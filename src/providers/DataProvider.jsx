import React, {createContext, useContext, useEffect, useState} from 'react'
import {useUtils} from "/src/helpers/utils.js"
import PageSkeleton from "/src/components/feedbacks/PageSkeleton.jsx"

const DataContext = createContext(null)
export const useData = () => useContext(DataContext)

const Status = {
    NOT_LOADED: 0,
    LOADED: 1
}

export const DataProvider = ({children}) => {
    const utils = useUtils()

    const [status, setStatus] = useState(Status.NOT_LOADED)
    const [jsonData, setJsonData] = useState({
        settings: {},
        strings: {},
        sections: [],
        categories: []
    })
    const [dataValidated, setDataValidated] = useState(false)

    useEffect(() => {
        _load().catch(error => console.error("Error loading portfolio data:", error))
    }, [])

    useEffect(() => {
        if(!jsonData.settings)
            return

        if(!dataValidated) {
            _validate()
        }

    }, [jsonData])

    const _load = async () => {
        const [jSettings, jStrings, jStructure] = await Promise.all([
            _loadJson("/data/settings.json"),
            _loadJson("/data/strings.json"),
            _loadJson("/data/structure.json")
        ])

        const categories = jStructure["categories"]

        const sections = await Promise.all(jStructure["sections"].map(async section => {
            const category = categories.find(category => category.id === section["categoryId"])
            if(!category) {
                throw new Error(`[DataProvider] The section with id "${section.id}" has an invalid categoryId "${section["categoryId"]}". There's no such category.`)
            }

            return {
                ...section,
                category,
                content: await _loadJson(section["jsonPath"])
            }
        }))

        const filteredCategories = categories.filter(category => {
            return sections.find(section => section.categoryId === category.id)
        })

        setJsonData(prevState => ({
            ...prevState,
            settings: jSettings,
            strings: jStrings,
            categories: filteredCategories,
            sections
        }))

        setStatus(Status.LOADED)
    }

    const _validate = () => {
        const sections = jsonData.sections
        if(!sections.length) {
            return
        }

        setDataValidated(true)
    }

    const _loadJson = async (path) => {
        const actualPath = utils.resolvePath(path)
        const request = await fetch(actualPath)
        if(!request.ok) {
            throw new Error(`[DataProvider] Failed to load "${actualPath}": ${request.status} ${request.statusText}`)
        }
        return request.json()
    }

    const getSettings = () => {
        return jsonData.settings
    }

    const getStrings = () => {
        return jsonData.strings
    }

    const getSections = () => {
        return jsonData.sections
    }

    const getCategories = () => {
        return jsonData.categories
    }

    const getCategorySections = (category) => {
        if(!category)
            return []
        return jsonData.sections.filter(section => section["categoryId"] === category.id)
    }

    return (
        <DataContext.Provider value={{
            getSettings,
            getStrings,
            getSections,
            getCategories,
            getCategorySections
        }}>
            {status === Status.LOADED && dataValidated && (
                <>{children}</>
            )}
            {status !== Status.LOADED || !dataValidated ? (
                <PageSkeleton/>
            ) : null}
        </DataContext.Provider>
    )
}
