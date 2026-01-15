import { TitleCard } from '@/components/general/TitleCard';
import { UserFilter } from '@/components/users/filters/UserFilter';
import { AddUserModal } from '@/components/users/modals/AddUserModal';
import { UserTable } from '@/components/users/tables/UserTable';
import { useAxiosUsers } from '@/hooks/users/useAxiosUsers';
import { Card, Space } from 'antd';
import React, { useEffect, useState } from 'react'

export const UserView = () => {

    const [ filters, setFilters ] = useState<{}>({ exclude: { role: "STAFF" }});
    const [ page, setPage ] = useState(1);
    const [ changes, setChanges ] = useState(false);

    const { users, getFiltered, loading, count } = useAxiosUsers();

    useEffect(() => {
        getFiltered(filters, page);
    }, [ filters, page, changes ]);
    
    
    

    return (
        <div>
            <Card
                title = {<TitleCard title = 'Usuarios'/>}
                extra = {
                    <Space>
                        <AddUserModal 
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
                        <UserFilter 
                            setFilters = {setFilters}
                            loading = {loading}
                            setPage={setPage}
                            count={count}
                        />
                    </div>
                    <div>
                        <UserTable 
                            count = {count}
                            loading = {loading}
                            page = {page}
                            setChanges = {setChanges}
                            setPage = {setPage}
                            users = {users}
                        />
                    </div>
                </Space>
            </Card>
        </div>
    )
}
