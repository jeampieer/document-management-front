import { LeftSliderLayout } from '@/layouts/LeftSliderLayout'
import { AreaView } from '@/views/users/AreaView'
import React from 'react'

const Areas = () => {
    return (
        <div>
            <LeftSliderLayout title = 'Áreas' selectedKey='areas' submenu='management'>
                <AreaView />
            </LeftSliderLayout>
        </div>
    )
}

export default Areas