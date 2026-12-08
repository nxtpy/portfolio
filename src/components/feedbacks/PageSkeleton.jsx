import "./PageSkeleton.scss"
import React from "react"

function PageSkeleton({ section = false }) {
    if(section) {
        return (
            <div className={`page-skeleton-section`} role={`status`} aria-label={`Loading section`}>
                <span className={`visually-hidden`}>Loading section content</span>
                <div className={`skeleton-line skeleton-section-title`}/>
                <div className={`skeleton-line skeleton-section-copy`}/>
                <div className={`skeleton-line skeleton-section-copy skeleton-section-copy-short`}/>
                <div className={`skeleton-section-card`}/>
            </div>
        )
    }

    return (
        <main className={`page-skeleton`} role={`status`} aria-label={`Loading portfolio`}>
            <span className={`visually-hidden`}>Loading portfolio content</span>
            <div className={`skeleton-profile`}>
                <div className={`skeleton-avatar`}/>
                <div className={`skeleton-profile-copy`}>
                    <div className={`skeleton-line skeleton-name`}/>
                    <div className={`skeleton-line skeleton-role`}/>
                </div>
            </div>
            <div className={`skeleton-content`}>
                <div className={`skeleton-line skeleton-page-title`}/>
                <div className={`skeleton-contact-row`}>
                    <div className={`skeleton-line skeleton-contact`}/>
                    <div className={`skeleton-line skeleton-contact`}/>
                    <div className={`skeleton-line skeleton-contact`}/>
                </div>
                <div className={`skeleton-line skeleton-section-title`}/>
                <div className={`skeleton-line skeleton-section-copy`}/>
                <div className={`skeleton-line skeleton-section-copy`}/>
                <div className={`skeleton-line skeleton-section-copy skeleton-section-copy-short`}/>
                <div className={`skeleton-card-grid`}>
                    <div className={`skeleton-section-card`}/>
                    <div className={`skeleton-section-card`}/>
                    <div className={`skeleton-section-card`}/>
                </div>
            </div>
            <div className={`skeleton-mobile-nav`} aria-hidden={`true`}>
                <span/><span/><span/><span/>
            </div>
        </main>
    )
}

export default PageSkeleton
