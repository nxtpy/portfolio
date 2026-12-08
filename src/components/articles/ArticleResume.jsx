import "./ArticleResume.scss"
import React from "react"
import Article from "/src/components/wrappers/Article.jsx"
import {useParser} from "/src/helpers/parser.js"

function ArticleResume({ data }) {
    const parser = useParser()
    const parsedData = parser.parseArticleData(data)
    const resume = parser.parseArticleItems(parsedData.items)[0]

    if(!resume?.firstLink?.href)
        return null

    return (
        <Article className={`article-resume`} title={parsedData.title}>
            <div className={`resume-card`}>
                <div className={`resume-card-details`}>
                    <div className={`resume-card-icon`} aria-hidden={`true`}>
                        <i className={resume.faIcon || `fa-solid fa-file-pdf`}/>
                    </div>
                    <div>
                        <h4 className={`resume-card-title`}>{resume.title || `Resume PDF`}</h4>
                        <p className={`resume-card-description`}>
                            View my latest resume online or download the PDF for later.
                        </p>
                    </div>
                </div>
                <div className={`resume-card-actions`}>
                    <a className={`resume-action resume-action-download`}
                       href={resume.firstLink.href}
                       download>
                        <i className={`fa-solid fa-download`} aria-hidden={`true`}/>
                        Download PDF
                    </a>
                    <a className={`resume-action resume-action-preview`}
                       href={resume.firstLink.href}
                       target={`_blank`}
                       rel={`noopener noreferrer`}>
                        <i className={`fa-solid fa-arrow-up-right-from-square`} aria-hidden={`true`}/>
                        Open PDF
                    </a>
                </div>
            </div>
            <div className={`resume-pdf-preview`}>
                <h4 className={`resume-pdf-preview-title`}>Resume Preview</h4>
                <iframe
                    src={resume.firstLink.href}
                    title={`Resume PDF preview`}
                    loading={`lazy`}
                >
                    <p>
                        PDF preview is unavailable in this browser.{" "}
                        <a href={resume.firstLink.href} target={`_blank`} rel={`noopener noreferrer`}>
                            Open the resume PDF
                        </a>
                    </p>
                </iframe>
            </div>
        </Article>
    )
}

export default ArticleResume
