import "./Scrollable.scss"
import React, {useEffect, useState} from 'react'

import {useUtils} from "/src/helpers/utils.js"
import {useWindow} from "/src/providers/WindowProvider.jsx"

let scrollbarModulePromise

const loadScrollbar = () => {
    if(!scrollbarModulePromise) {
        scrollbarModulePromise = Promise.all([
            import('smooth-scrollbar'),
            import('smooth-scrollbar/plugins/overscroll')
        ]).then(([scrollbarModule, overscrollModule]) => {
            const Scrollbar = scrollbarModule.default
            Scrollbar.use(overscrollModule.default)
            return Scrollbar
        })
    }

    return scrollbarModulePromise
}

function Scrollable({ children, id, scrollEnabled, scrollActive }) {
    const utils = useUtils()
    const {isMobileLayout} = useWindow()
    const [pluginScrollbar, setPluginScrollbar] = useState(null)
    const canPluginScroll = pluginScrollbar && pluginScrollbar.limit.y > 0

    useEffect(() => {
        let cancelled = false
        const supportsPlugin = !isMobileLayout()

        if(scrollEnabled && supportsPlugin) {
            _createPlugin(() => cancelled).catch(error => {
                console.error("Error loading custom scrollbar:", error)
            })
        }
        else {
            _deactivatePlugin()
        }

        return () => {
            cancelled = true
        }
    }, [scrollEnabled])

    useEffect(() => {
        const div = document.getElementById(id)
        if(!scrollActive || !div)
            return

        _scrollToTop()
    }, [scrollActive])

    const _createPlugin = async (isCancelled) => {
        if(pluginScrollbar)
            return

        const Scrollbar = await loadScrollbar()
        if(isCancelled())
            return

        const target = document.getElementById(id)
        if(!target)
            return

        const scrollbar = Scrollbar.init(target, {
            damping: 0.2,
            renderByPixels: true,
            alwaysShowTracks: true,
            continuousScrolling: true,
            plugins: {
                overscroll: {
                    effect: 'glow',
                    glowColor: utils.getBootstrapColor('secondary')
                }
            }
        })

        setPluginScrollbar(scrollbar)
    }

    const _deactivatePlugin = () => {
        if(!pluginScrollbar)
            return

        const target = document.getElementById(id)
        Scrollbar.destroy(target)
        setPluginScrollbar(null)
    }

    const _scrollToTop = () => {
        const div = document.getElementById(id)
        if(!div)
            return
        if(pluginScrollbar)
            pluginScrollbar.scrollTo(0, 0)
        else
            div.scrollTop = 0
    }

    return (
        <div className={`custom-scrollable ${utils.strIf(!scrollEnabled || !canPluginScroll, `custom-scrollable-disabled`)}`}
             id={id}>
            <div className={`custom-scrollable-content`}>
                {children}
            </div>
        </div>
    )
}

export default Scrollable