/**
 * The Digital Edit — Vanilla JavaScript Enhancements
 * Handles progress indicator, navigation, live article search,
 * IntersectionObserver TOC tracking, sharing, newsletter validation,
 * related article preview modal, and back-to-top controls.
 */

document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('site-header');
    const progressBar = document.getElementById('reading-progress-bar');
    const articleEl = document.getElementById('main-article');
    const toastEl = document.getElementById('toast');
    const backToTopBtn = document.getElementById('back-to-top');

    let toastTimer = null;

    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add('is-visible');
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => {
            toastEl.classList.remove('is-visible');
        }, 2800);
    }

    /* ----------------------------------------------------------------------
       1. Reading Progress Bar & Sticky Header State
       ---------------------------------------------------------------------- */
    let scrollTicking = false;

    function updateScrollUI() {
        const scrollY = window.scrollY || window.pageYOffset;

        if (header) {
            header.classList.toggle('is-scrolled', scrollY > 12);
        }

        if (backToTopBtn) {
            const footerEl = document.getElementById('site-footer');
            const footerVisible = footerEl && footerEl.getBoundingClientRect().top < window.innerHeight - 24;
            backToTopBtn.classList.toggle('is-visible', scrollY > 520 && !footerVisible);
        }

        if (progressBar && articleEl) {
            const rect = articleEl.getBoundingClientRect();
            const articleTop = scrollY + rect.top;
            const articleHeight = articleEl.offsetHeight;
            const viewportHeight = window.innerHeight;
            const scrollable = Math.max(1, articleHeight - viewportHeight * 0.45);
            const rawProgress = ((scrollY - articleTop + viewportHeight * 0.2) / scrollable) * 100;
            const clamped = Math.max(0, Math.min(100, rawProgress));
            progressBar.style.width = `${clamped.toFixed(2)}%`;
        }

        scrollTicking = false;
    }

    window.addEventListener(
        'scroll',
        () => {
            if (!scrollTicking) {
                window.requestAnimationFrame(updateScrollUI);
                scrollTicking = true;
            }
        },
        { passive: true }
    );
    window.addEventListener('resize', updateScrollUI, { passive: true });
    updateScrollUI();

    /* ----------------------------------------------------------------------
       2. Mobile Navigation Drawer
       ---------------------------------------------------------------------- */
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    function setMobileMenu(open) {
        if (!menuToggle || !mobileNav) return;
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.classList.toggle('is-active', open);
        mobileNav.hidden = !open;
    }

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
            setMobileMenu(!isOpen);
            if (!isOpen) setSearchPanel(false);
        });

        mobileNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setMobileMenu(false));
        });
    }

    /* ----------------------------------------------------------------------
       3. Live Article & Related Topic Search Panel
       ---------------------------------------------------------------------- */
    const searchToggle = document.getElementById('search-toggle');
    const searchPanel = document.getElementById('search-panel');
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('article-search-input');
    const searchClear = document.getElementById('search-clear');
    const searchClose = document.getElementById('search-close');
    const searchResults = document.getElementById('search-results');

    const searchableItems = [];

    document.querySelectorAll('.article-section[id]').forEach((section) => {
        const heading = section.querySelector('h2');
        const paragraphs = Array.from(section.querySelectorAll('p')).map((p) => p.textContent.trim()).join(' ');
        if (heading) {
            searchableItems.push({
                type: 'Article Section',
                title: heading.textContent.trim(),
                text: `${heading.textContent.trim()} ${paragraphs}`.toLowerCase(),
                snippet: paragraphs.slice(0, 128).trim() + (paragraphs.length > 128 ? '…' : ''),
                targetId: section.id,
            });
        }
    });

    document.querySelectorAll('.related-card').forEach((card, index) => {
        const titleEl = card.querySelector('.related-card__title');
        const descEl = card.querySelector('.related-card__desc');
        const catEl = card.querySelector('.category-tag');
        if (titleEl && descEl) {
            searchableItems.push({
                type: `Related · ${catEl ? catEl.textContent.trim() : 'Article'}`,
                title: titleEl.textContent.trim(),
                text: `${titleEl.textContent} ${descEl.textContent} ${catEl ? catEl.textContent : ''}`.toLowerCase(),
                snippet: descEl.textContent.trim(),
                cardIndex: index,
            });
        }
    });

    function setSearchPanel(open) {
        if (!searchToggle || !searchPanel) return;
        searchToggle.setAttribute('aria-expanded', String(open));
        searchPanel.hidden = !open;
        if (open) {
            setMobileMenu(false);
            window.setTimeout(() => {
                if (searchInput) searchInput.focus();
            }, 40);
        }
    }

    function escapeHTML(str) {
        return str.replace(/[&<>"']/g, (ch) => {
            const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
            return map[ch];
        });
    }

    function renderSearchResults(query) {
        if (!searchResults) return;
        const cleaned = query.trim().toLowerCase();

        if (searchClear) {
            searchClear.hidden = cleaned.length === 0;
        }

        if (!cleaned) {
            searchResults.innerHTML =
                '<p class="search-results__hint">Try searching for <strong>healthcare</strong>, <strong>education</strong>, <strong>generative</strong>, <strong>privacy</strong>, or <strong>creativity</strong>.</p>';
            return;
        }

        const matches = searchableItems.filter((item) => item.text.includes(cleaned));

        if (!matches.length) {
            searchResults.innerHTML = `<p class="search-results__empty">No sections or related previews matched "<strong>${escapeHTML(query.trim())}</strong>".</p>`;
            return;
        }

        searchResults.innerHTML = matches
            .slice(0, 6)
            .map(
                (item, idx) => `
                <button type="button" class="search-result-item" data-match-idx="${idx}">
                    <span>
                        <span class="search-result-item__type">${escapeHTML(item.type)}</span>
                        <span class="search-result-item__title">${escapeHTML(item.title)}</span>
                        <span class="search-result-item__snippet">${escapeHTML(item.snippet)}</span>
                    </span>
                    <span class="search-result-item__arrow" aria-hidden="true">&rarr;</span>
                </button>`
            )
            .join('');

        searchResults.querySelectorAll('.search-result-item').forEach((btn) => {
            btn.addEventListener('click', () => {
                const match = matches[Number(btn.dataset.matchIdx)];
                setSearchPanel(false);
                if (match.targetId) {
                    const target = document.getElementById(match.targetId);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        target.classList.remove('is-search-target');
                        void target.offsetWidth;
                        target.classList.add('is-search-target');
                    }
                } else if (typeof match.cardIndex === 'number') {
                    const relatedCards = document.querySelectorAll('.related-card');
                    const card = relatedCards[match.cardIndex];
                    if (card) {
                        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        const trigger = card.querySelector('[data-preview-open]');
                        if (trigger) {
                            window.setTimeout(() => trigger.click(), 380);
                        }
                    }
                }
            });
        });
    }

    if (searchToggle && searchPanel) {
        searchToggle.addEventListener('click', () => {
            const isOpen = searchToggle.getAttribute('aria-expanded') === 'true';
            setSearchPanel(!isOpen);
        });
    }

    if (searchClose) {
        searchClose.addEventListener('click', () => setSearchPanel(false));
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
    }

    if (searchClear && searchInput) {
        searchClear.addEventListener('click', () => {
            searchInput.value = '';
            renderSearchResults('');
            searchInput.focus();
        });
    }

    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const firstMatch = searchResults && searchResults.querySelector('.search-result-item');
            if (firstMatch) firstMatch.click();
        });
    }

    /* ----------------------------------------------------------------------
       4. Table of Contents — Responsive Toggle & IntersectionObserver
       ---------------------------------------------------------------------- */
    const tocToggle = document.getElementById('toc-toggle');
    const tocBody = document.getElementById('toc-body');
    const tocLinks = Array.from(document.querySelectorAll('.toc-list__link'));
    const sections = Array.from(document.querySelectorAll('.article-section[id]'));
    const mobileQuery = window.matchMedia('(max-width: 980px)');

    function syncTocForViewport() {
        if (!tocToggle || !tocBody) return;
        if (mobileQuery.matches) {
            tocToggle.setAttribute('aria-expanded', 'false');
            tocBody.classList.add('is-collapsed');
        } else {
            tocToggle.setAttribute('aria-expanded', 'true');
            tocBody.classList.remove('is-collapsed');
        }
    }

    syncTocForViewport();
    if (typeof mobileQuery.addEventListener === 'function') {
        mobileQuery.addEventListener('change', syncTocForViewport);
    }

    if (tocToggle && tocBody) {
        tocToggle.addEventListener('click', () => {
            if (!mobileQuery.matches) return;
            const expanded = tocToggle.getAttribute('aria-expanded') === 'true';
            tocToggle.setAttribute('aria-expanded', String(!expanded));
            tocBody.classList.toggle('is-collapsed', expanded);
        });
    }

    function setActiveTocLink(id) {
        tocLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', isActive);
            if (isActive) {
                link.setAttribute('aria-current', 'true');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    tocLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    setActiveTocLink(target.id);
                    if (window.history && window.history.replaceState) {
                        window.history.replaceState(null, '', href);
                    }
                    if (mobileQuery.matches && tocToggle && tocBody) {
                        tocToggle.setAttribute('aria-expanded', 'false');
                        tocBody.classList.add('is-collapsed');
                    }
                }
            }
        });
    });

    if ('IntersectionObserver' in window && sections.length) {
        const visibleSections = new Map();

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        visibleSections.set(entry.target.id, entry.boundingClientRect.top);
                    } else {
                        visibleSections.delete(entry.target.id);
                    }
                });

                if (visibleSections.size > 0) {
                    const topMost = Array.from(visibleSections.entries()).sort((a, b) => a[1] - b[1])[0][0];
                    setActiveTocLink(topMost);
                }
            },
            {
                rootMargin: '-18% 0px -65% 0px',
                threshold: [0, 0.25, 0.5],
            }
        );

        sections.forEach((sec) => observer.observe(sec));
        setActiveTocLink(sections[0].id);
    }

    /* ----------------------------------------------------------------------
       5. Social Sharing, Copy Link & Native Web Share API
       ---------------------------------------------------------------------- */
    const shareTitle = document.title;
    const shareURL = window.location.href.split('#')[0];

    document.querySelectorAll('[data-share]').forEach((btn) => {
        const network = btn.dataset.share;

        if (network === 'native') {
            if (navigator.share) {
                btn.hidden = false;
            }
            btn.addEventListener('click', async () => {
                try {
                    await navigator.share({
                        title: shareTitle,
                        text: 'Read this feature essay from The Digital Edit:',
                        url: shareURL,
                    });
                } catch (err) {
                    if (err && err.name !== 'AbortError') {
                        showToast('Unable to open device share menu.');
                    }
                }
            });
            return;
        }

        if (network === 'copy') {
            btn.addEventListener('click', async () => {
                const labelEl = btn.querySelector('[data-copy-label]');
                try {
                    if (navigator.clipboard && window.isSecureContext) {
                        await navigator.clipboard.writeText(shareURL);
                    } else {
                        const textarea = document.createElement('textarea');
                        textarea.value = shareURL;
                        textarea.setAttribute('readonly', '');
                        textarea.style.position = 'fixed';
                        textarea.style.left = '-9999px';
                        document.body.appendChild(textarea);
                        textarea.select();
                        document.execCommand('copy');
                        textarea.remove();
                    }
                    btn.classList.add('is-copied');
                    if (labelEl) labelEl.textContent = 'Copied!';
                    showToast('Article link copied to clipboard.');
                    window.setTimeout(() => {
                        btn.classList.remove('is-copied');
                        if (labelEl) labelEl.textContent = 'Copy link';
                    }, 2200);
                } catch {
                    showToast('Could not copy link. Please copy it from the address bar.');
                }
            });
            return;
        }

        btn.addEventListener('click', () => {
            const encodedUrl = encodeURIComponent(shareURL);
            const encodedTitle = encodeURIComponent(shareTitle);
            let targetUrl = '';

            if (network === 'whatsapp') {
                targetUrl = `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`;
            } else if (network === 'linkedin') {
                targetUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
            } else if (network === 'facebook') {
                targetUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
            }

            if (targetUrl) {
                window.open(targetUrl, '_blank', 'noopener,noreferrer,width=680,height=560');
            }
        });
    });

    /* ----------------------------------------------------------------------
       6. Newsletter Form Validation (Frontend-Only Demo)
       ---------------------------------------------------------------------- */
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterEmail = document.getElementById('newsletter-email');
    const newsletterFeedback = document.getElementById('newsletter-feedback');

    if (newsletterForm && newsletterEmail && newsletterFeedback) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const value = newsletterEmail.value.trim();

            newsletterEmail.classList.remove('is-invalid');
            newsletterFeedback.classList.remove('is-error', 'is-success');

            if (!value) {
                newsletterEmail.classList.add('is-invalid');
                newsletterFeedback.classList.add('is-error');
                newsletterFeedback.textContent = 'Please enter your email address to subscribe.';
                newsletterEmail.focus();
                return;
            }

            if (!emailPattern.test(value)) {
                newsletterEmail.classList.add('is-invalid');
                newsletterFeedback.classList.add('is-error');
                newsletterFeedback.textContent = 'Please enter a valid email address (for example, name@example.com).';
                newsletterEmail.focus();
                return;
            }

            newsletterFeedback.classList.add('is-success');
            newsletterFeedback.textContent =
                'Thank you — your email passed validation! Note: This is a frontend-only demonstration, so no address was stored or sent.';
            newsletterForm.reset();
            showToast('Subscription validation succeeded (demo mode).');
        });

        newsletterEmail.addEventListener('input', () => {
            newsletterEmail.classList.remove('is-invalid');
            if (newsletterFeedback.classList.contains('is-error')) {
                newsletterFeedback.classList.remove('is-error');
                newsletterFeedback.textContent = '';
            }
        });
    }

    /* ----------------------------------------------------------------------
       7. Related Article Preview Modal
       ---------------------------------------------------------------------- */
    const previewModal = document.getElementById('preview-modal');
    const modalImage = document.getElementById('preview-modal-image');
    const modalCategory = document.getElementById('preview-modal-category');
    const modalReadtime = document.getElementById('preview-modal-readtime');
    const modalTitle = document.getElementById('preview-modal-title');
    const modalSummary = document.getElementById('preview-modal-summary');
    let lastFocusedBeforeModal = null;

    function openPreviewModal(trigger) {
        if (!previewModal) return;
        lastFocusedBeforeModal = document.activeElement;
        modalImage.src = trigger.dataset.image || '';
        modalImage.alt = trigger.dataset.alt || '';
        modalCategory.textContent = trigger.dataset.category || '';
        modalReadtime.textContent = trigger.dataset.readtime || '';
        modalTitle.textContent = trigger.dataset.title || '';
        modalSummary.textContent = trigger.dataset.summary || '';
        previewModal.hidden = false;
        document.body.style.overflow = 'hidden';
        const closeBtn = document.getElementById('preview-modal-close');
        if (closeBtn) closeBtn.focus();
    }

    function closePreviewModal() {
        if (!previewModal || previewModal.hidden) return;
        previewModal.hidden = true;
        document.body.style.overflow = '';
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
            lastFocusedBeforeModal.focus();
        }
    }

    document.querySelectorAll('[data-preview-open]').forEach((btn) => {
        btn.addEventListener('click', () => openPreviewModal(btn));
    });

    document.querySelectorAll('[data-modal-close]').forEach((btn) => {
        btn.addEventListener('click', closePreviewModal);
    });

    /* ----------------------------------------------------------------------
       8. Back-to-Top Controls & Global Escape Handling
       ---------------------------------------------------------------------- */
    document.querySelectorAll('[data-scroll-top]').forEach((btn) => {
        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closePreviewModal();
            setSearchPanel(false);
            setMobileMenu(false);
        }
    });
});
