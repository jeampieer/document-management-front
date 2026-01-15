
import { Button, Form, Input, Select, Tag, Typography } from 'antd';
import React, { useEffect } from 'react';

interface Props {
    setFilters: React.Dispatch<React.SetStateAction<{}>>;
    loading: boolean;
    setPage: React.Dispatch<React.SetStateAction<number>>;
    count?: number;
}

export const DocumentFilter = ({ loading, setFilters, setPage, count }: Props) => {

    const [form] = Form.useForm();

    const onFinish = (values: any) => {
        setFilters({ filter: { 
            name__icontains: values.name,
        } });
        setPage(1);
    };

    const resetFilter = () => {
        setFilters({ filter: {}});
        form.resetFields();
        setPage(1);
    };
    
    return (
        <div>
            <Typography.Title level={5}>Filtros</Typography.Title>
            <Form name="filterDocument"
                layout='vertical'
                form = {form}
                onFinish={onFinish}
            >
                <div className='autoGrid'>
                    <Form.Item name="name"
                        label="Nombre"
                    >
                        <Input
                            placeholder='Ingrese el nombre'
                        />
                    </Form.Item>
                </div>
                <div style={{display:"flex", justifyContent:"space-between"}}>
                    <div>
                        <span>
                            Hay <Tag.CheckableTag checked>{ loading ? "--" : count}</Tag.CheckableTag>registros
                        </span>
                    </div>
                    <div>
                        <Button
                            size='small'
                            onClick={() => resetFilter()}
                            loading={loading}
                        >
                            Borrar filtros
                        </Button>
                        <Button
                            type='primary'
                            size='small'
                            htmlType='submit'
                            loading={loading}
                        >
                            Filtrar
                        </Button>
                    </div>
                </div>
            </Form>
        </div>
    )
};
