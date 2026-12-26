<?php
/**
 * Shared site header component for The Digital Edit.
 * Expects $site, $article, $nav_items, and $current_url from index.php.
 */

if (!function_exists('e')) {
    function e(string $value): string
    {
        return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= e($article['title']); ?> | <?= e($site['name']); ?></title>
    <meta name="description" content="<?= e($article['excerpt']); ?>">
    <meta name="author" content="<?= e($article['author']); ?>">
    <meta name="theme-color" content="#111827">

    <!-- Open Graph / Social Metadata -->
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="<?= e($site['name']); ?>">
    <meta property="og:title" content="<?= e($article['title']); ?>">
    <meta property="og:description" content="<?= e($article['excerpt']); ?>">
    <meta property="og:url" content="<?= e($current_url); ?>">
    <meta property="og:image" content="<?= e($og_image_url); ?>">
    <meta property="article:published_time" content="<?= e($article['published_iso']); ?>">
    <meta property="article:section" content="<?= e($article['category']); ?>">

    <!-- Twitter Card Metadata -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="<?= e($article['title']); ?>">
    <meta name="twitter:description" content="<?= e($article['excerpt']); ?>">
    <meta name="twitter:image" content="<?= e($og_image_url); ?>">

    <!-- Favicon -->
    <link rel="icon" type="image/svg+xml" href="favicon.svg">

    <!-- Typography: Playfair Display & Inter -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400;1,500&display=swap" rel="stylesheet">

    <!-- Editorial Stylesheet -->
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body id="top">
    <!-- Accessible Skip Link -->
    <a class="skip-link" href="#main-article">Skip to article content</a>

    <!-- Reading Progress Bar -->
    <div class="reading-progress" aria-hidden="true">
        <div class="reading-progress__bar" id="reading-progress-bar"></div>
    </div>

    <!-- Site Header -->
    <header class="site-header" id="site-header">
        <div class="container site-header__inner">
            <!-- Brand Identity -->
            <a href="#top" class="brand" aria-label="<?= e($site['name']); ?> — <?= e($site['tagline']); ?>">
                <span class="brand__mark" aria-hidden="true">
                    <svg viewBox="0 0 36 36" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="36" height="36" rx="8" fill="#111827"/>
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

            <!-- Desktop Navigation -->
            <nav class="site-nav" aria-label="Primary navigation">
                <ul class="site-nav__list">
                    <?php foreach ($nav_items as $item): ?>
                        <li>
                            <a
                                href="<?= e($item['href']); ?>"
                                class="site-nav__link"
                                <?= !empty($item['current']) ? 'aria-current="page"' : ''; ?>
                            ><?= e($item['label']); ?></a>
                        </li>
                    <?php endforeach; ?>
                </ul>
            </nav>

            <!-- Header Actions -->
            <div class="site-header__actions">
                <button
                    type="button"
                    class="icon-btn"
                    id="search-toggle"
                    aria-label="Search this article and related topics"
                    aria-expanded="false"
                    aria-controls="search-panel"
                >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="11" cy="11" r="7"></circle>
                        <path d="m20 20-3.5-3.5"></path>
                    </svg>
                </button>

                <a href="#newsletter" class="btn btn--primary btn--sm header-subscribe">Subscribe</a>

                <button
                    type="button"
                    class="menu-toggle"
                    id="menu-toggle"
                    aria-label="Toggle navigation menu"
                    aria-expanded="false"
                    aria-controls="mobile-nav"
                >
                    <span class="menu-toggle__line"></span>
                    <span class="menu-toggle__line"></span>
                    <span class="menu-toggle__line"></span>
                </button>
            </div>
        </div>

        <!-- Expandable Search Panel -->
        <div class="search-panel" id="search-panel" hidden>
            <div class="container search-panel__inner">
                <form class="search-form" id="search-form" role="search" novalidate>
                    <label class="sr-only" for="article-search-input">Search sections and related articles</label>
                    <svg class="search-form__icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="11" cy="11" r="7"></circle>
                        <path d="m20 20-3.5-3.5"></path>
                    </svg>
                    <input
                        type="search"
                        id="article-search-input"
                        class="search-form__input"
                        placeholder="Search article sections, AI topics, or related reads..."
                        autocomplete="off"
                    >
                    <button type="button" class="search-form__clear" id="search-clear" aria-label="Clear search" hidden>Clear</button>
                    <button type="button" class="search-form__close" id="search-close" aria-label="Close search panel">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M18 6 6 18"></path>
                            <path d="m6 6 12 12"></path>
                        </svg>
                    </button>
                </form>

                <div class="search-results" id="search-results" aria-live="polite">
                    <p class="search-results__hint">Try searching for <strong>healthcare</strong>, <strong>education</strong>, <strong>generative</strong>, <strong>privacy</strong>, or <strong>creativity</strong>.</p>
                </div>
            </div>
        </div>

        <!-- Mobile Navigation Drawer -->
        <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" hidden>
            <div class="container mobile-nav__inner">
                <ul class="mobile-nav__list">
                    <?php foreach ($nav_items as $item): ?>
                        <li>
                            <a href="<?= e($item['href']); ?>" class="mobile-nav__link"><?= e($item['label']); ?></a>
                        </li>
                    <?php endforeach; ?>
                </ul>
                <div class="mobile-nav__cta">
                    <a href="#newsletter" class="btn btn--primary btn--full">Subscribe to The Digital Edit</a>
                </div>
            </div>
        </nav>
    </header>
