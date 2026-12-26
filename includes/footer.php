<?php
/**
 * Shared editorial footer component for The Digital Edit.
 * Expects $site, $nav_items, and $social_links from index.php.
 */
?>
    <!-- Editorial Footer -->
    <footer class="site-footer" id="site-footer">
        <div class="container">
            <div class="site-footer__grid">
                <!-- Brand Column -->
                <div class="site-footer__brand-col">
                    <a href="#top" class="brand brand--light" aria-label="<?= e($site['name']); ?>">
                        <span class="brand__mark" aria-hidden="true">
                            <svg viewBox="0 0 36 36" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="36" height="36" rx="8" fill="#1F2937" stroke="rgba(255,255,255,0.12)"/>
                                <path d="M9.5 10.5H16.5C21.6 10.5 25 13.5 25 18C25 22.5 21.6 25.5 16.5 25.5H9.5V10.5ZM13.3 13.8V22.2H16.2C19.3 22.2 21.1 20.5 21.1 18C21.1 15.5 19.3 13.8 16.2 13.8H13.3Z" fill="#F8F8F5"/>
                                <circle cx="27.2" cy="9.8" r="2.6" fill="#4169E1"/>
                                <circle cx="27.2" cy="9.8" r="1.15" fill="#8B7CF6"/>
                            </svg>
                        </span>
                        <span class="brand__text">
                            <span class="brand__name"><?= e($site['name']); ?></span>
                            <span class="brand__tagline"><?= e($site['tagline']); ?></span>
                        </span>
                    </a>
                    <p class="site-footer__description">
                        An independent editorial publication dedicated to thoughtful reporting on artificial intelligence, digital culture, and the technologies quietly reshaping everyday life.
                    </p>
                </div>

                <!-- Navigation Column -->
                <div class="site-footer__col">
                    <h2 class="site-footer__heading">Sections</h2>
                    <ul class="site-footer__links">
                        <?php foreach ($nav_items as $item): ?>
                            <li><a href="<?= e($item['href']); ?>"><?= e($item['label']); ?></a></li>
                        <?php endforeach; ?>
                        <li><a href="#related-articles">Continue Exploring</a></li>
                    </ul>
                </div>

                <!-- Article Guide Column -->
                <div class="site-footer__col">
                    <h2 class="site-footer__heading">In This Essay</h2>
                    <ul class="site-footer__links">
                        <li><a href="#what-is-ai">What Is AI?</a></li>
                        <li><a href="#everyday-life">AI in Everyday Life</a></li>
                        <li><a href="#healthcare">AI in Healthcare</a></li>
                        <li><a href="#benefits-challenges">Benefits &amp; Challenges</a></li>
                        <li><a href="#responsible-ai">Using AI Responsibly</a></li>
                    </ul>
                </div>

                <!-- Connect Column -->
                <div class="site-footer__col">
                    <h2 class="site-footer__heading">Follow &amp; Share</h2>
                    <p class="site-footer__note">Share this story or jump to our reading channels.</p>
                    <div class="site-footer__socials">
                        <?php foreach ($social_links as $social): ?>
                            <a
                                href="<?= e($social['href']); ?>"
                                class="social-pill"
                                aria-label="<?= e($social['aria']); ?>"
                                <?= !empty($social['external']) ? 'target="_blank" rel="noopener noreferrer"' : ''; ?>
                            >
                                <?= $social['icon']; ?>
                            </a>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>

            <!-- Footer Bottom Bar -->
            <div class="site-footer__bottom">
                <p class="site-footer__copyright">
                    &copy; 2026 <?= e($site['name']); ?>. All rights reserved. Crafted for thoughtful digital reading.
                </p>
                <button type="button" class="footer-top-btn" data-scroll-top>
                    <span>Back to top</span>
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="m18 15-6-6-6 6"></path>
                    </svg>
                </button>
            </div>
        </div>
    </footer>

    <!-- Floating Back-to-Top Button -->
    <button
        type="button"
        class="back-to-top"
        id="back-to-top"
        aria-label="Scroll back to top"
        data-scroll-top
    >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m18 15-6-6-6 6"></path>
        </svg>
    </button>

    <!-- Accessible Toast Notification -->
    <div class="toast" id="toast" role="status" aria-live="polite" aria-atomic="true"></div>

    <!-- Related Article Preview Modal -->
    <div class="preview-modal" id="preview-modal" role="dialog" aria-modal="true" aria-labelledby="preview-modal-title" hidden>
        <div class="preview-modal__backdrop" data-modal-close></div>
        <div class="preview-modal__dialog">
            <button type="button" class="preview-modal__close" id="preview-modal-close" aria-label="Close article preview" data-modal-close>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M18 6 6 18"></path>
                    <path d="m6 6 12 12"></path>
                </svg>
            </button>
            <div class="preview-modal__media">
                <img id="preview-modal-image" src="" alt="" width="640" height="400">
            </div>
            <div class="preview-modal__body">
                <div class="preview-modal__meta">
                    <span class="category-tag" id="preview-modal-category"></span>
                    <span class="preview-modal__readtime" id="preview-modal-readtime"></span>
                </div>
                <h3 class="preview-modal__title" id="preview-modal-title"></h3>
                <p class="preview-modal__summary" id="preview-modal-summary"></p>
                <p class="preview-modal__notice">
                    Preview card only &mdash; this single-page editorial project features the full essay on how artificial intelligence is transforming everyday life.
                </p>
                <div class="preview-modal__actions">
                    <button type="button" class="btn btn--primary" data-modal-close>Continue Reading Main Essay</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Main Vanilla JavaScript -->
    <script src="assets/js/script.js" defer></script>
</body>
</html>
