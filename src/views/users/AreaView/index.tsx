import { TitleCard } from '@/components/general/TitleCard';
import { AreaFilter } from '@/components/users/filters/AreaFilter';
import { AddAreaModal } from '@/components/users/modals/AddAreaModal';
import { AreaTable } from '@/components/users/tables/AreaTable';
import { useAxiosAreas } from '@/hooks/users/useAxiosAreas';
import { Card, Space } from 'antd';
import React, { useEffect, useState } from 'react'

export const AreaView = () => {

    const [ filters, setFilters ] = useState<{}>({});
    const [ page, setPage ] = useState(1);
    const [ changes, setChanges ] = useState(false);

    const { areas, getFiltered, loading, count } = useAxiosAreas();

    useEffect(() => {
        getFiltered(filters, page);
    }, [ filters, page, changes ]);

    
    return (
        <div>
            <Card
                title = {<TitleCard title = 'Áreas'/>}
                extra = {
                    <Space>
                        <AddAreaModal 
                            setChanges = {setChanges}
                        />
                    </Space>
                }
                >
                <Space 
                    direction = 'vertical'
                    size = {16}
                    style = {{width: "100%"}}
                >
                    <div>
                        <AreaFilter 
                            setFilters = {setFilters}
                            loading = {loading}
                            setPage={setPage}
                            count={count}
                        />
                    </div>
                    <div>
                        <AreaTable 
                            count = {count}
                            loading = {loading}
                            page = {page}
                            setChanges = {setChanges}
                            setPage = {setPage}
                            areas = {areas}
                        />
                    </div>
                </Space>
            </Card>
        </div>
    )
}
