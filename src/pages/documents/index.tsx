import { LeftSliderLayout } from '@/layouts/LeftSliderLayout'
import { DocumentView } from '@/views/documents/DocumentView'
import React from 'react'

const Users = () => {
    return (
        <div>
            <LeftSliderLayout title = 'Documentos' selectedKey='documents' submenu='management'>
                <DocumentView />
            </LeftSliderLayout>
        </div>
    )
}

export default Users