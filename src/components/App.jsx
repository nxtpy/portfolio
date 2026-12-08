import "/src/styles/app.scss"
import React, {lazy, Suspense} from 'react'
import Portfolio from "/src/components/Portfolio.jsx"
import ActivitySpinner from "/src/components/feedbacks/ActivitySpinner.jsx"
import {useFeedbacks} from "/src/providers/FeedbacksProvider.jsx"

const YoutubeModal = lazy(() => import("/src/components/modals/YoutubeModal.jsx"))
const GalleryModal = lazy(() => import("/src/components/modals/GalleryModal.jsx"))
const Notifications = lazy(() => import("/src/components/feedbacks/Notifications.jsx"))
const ConfirmationWindow = lazy(() => import("/src/components/modals/ConfirmationWindow.jsx"))
const AnimatedCursor = lazy(() => import("/src/components/feedbacks/AnimatedCursor.jsx").then(module => ({
    default: module.AnimatedCursor
})))

function App() {
    return (
        <div className={`app-wrapper`}>
            <AppFeedbacks/>
            <Portfolio/>
        </div>
    )
}

function AppFeedbacks() {
    const {
        listSpinnerActivities,
        isAnimatedCursorEnabled,
        isAnimatedCursorActive,
        isModalOpen,
        displayingNotification,
        killNotification,
        displayingYoutubeVideo,
        hideYoutubeVideo,
        displayingGallery,
        hideGallery,
        pendingConfirmation,
        hideConfirmationDialog
    } = useFeedbacks()


    const spinnerActivities = listSpinnerActivities()
    const animatedCursorEnabled = isAnimatedCursorEnabled()
    const animatedCursorActive = isAnimatedCursorActive()
    const modalOpen = isModalOpen()

    return (
        <>
            {spinnerActivities && (
                <ActivitySpinner activities={spinnerActivities}/>
            )}

            {isAnimatedCursorEnabled() && (
                <Suspense fallback={null}>
                    <AnimatedCursor enabled={animatedCursorEnabled}
                                    active={animatedCursorActive}
                                    modalOpen={modalOpen}/>
                </Suspense>
            )}

            <Suspense fallback={null}>
                {displayingNotification && (
                    <Notifications displayingNotification={displayingNotification}
                                   killNotification={killNotification}/>
                )}
                {displayingYoutubeVideo && (
                    <YoutubeModal displayingYoutubeVideo={displayingYoutubeVideo}
                                  hideYoutubeVideo={hideYoutubeVideo}/>
                )}
                {displayingGallery && (
                    <GalleryModal displayingGallery={displayingGallery}
                                  hideGallery={hideGallery}/>
                )}
                {pendingConfirmation && (
                    <ConfirmationWindow pendingConfirmation={pendingConfirmation}
                                        hideConfirmationDialog={hideConfirmationDialog}/>
                )}
            </Suspense>
        </>
    )
}

export default App
