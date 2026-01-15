import { useAxiosAreas } from '@/hooks/users/useAxiosAreas';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Form, Input, Select, Tag, Typography } from 'antd';
import React, { useEffect } from 'react';

interface Props {
    setFilters: React.Dispatch<React.SetStateAction<{}>>;
    loading: boolean;
    setPage: React.Dispatch<React.SetStateAction<number>>;
    count?: number;
    
}

export const UserFilter = ({ loading, setFilters, setPage, count }: Props) => {

    const [form] = Form.useForm();

    const { areas, getFiltered, loading:loadingAreas } = useAxiosAreas();

    const onFinish = (values: any) => {
        setFilters({ filter: { 
            first_name__icontains: values.firstName,
            dni__icontains: values.dni,
        }, exclude: {
            role: "DRIVER",
        } });
        setPage(1);
    };

    const resetFilter = () => {
        setFilters({ exclude: { role: "DRIVER" }});
        form.resetFields();
        setPage(1);
    };

    useEffect(() => {
        getFiltered({filter: {state: true}});
    }, [ ]);
    

    return (
        <div>
            <Typography.Title level={5}>Filtros</Typography.Title>
            <Form name="filterUser"
                layout='vertical'
                form = {form}
                onFinish={onFinish}
            >
                <div className='autoGrid'>
                    <Form.Item name="firstName"
                        label="Nombre"
                    >
                        <Input
                            placeholder='Ingrese el nombre'
                        />
                    </Form.Item>
                    <Form.Item name="dni"
                        label="DNI"
                    >
                        <Input
                            placeholder='Ingrese el DNI 1'
                        />
                    </Form.Item>
                    <Form.Item name="area"
                        label="Área"
                    >
                        <Select
                            placeholder = "Seleccione una área"
                            showSearch
                            allowClear
                            loading = {loadingAreas}
                            optionFilterProp = "children"
                            filterOption = {(input, option:any) => option.children.toLowerCase().includes(input.toLowerCase())}
                        >
                            {areas.map(i => (
                                <Select.Option key={i.id} value={i.id}>{i.name}</Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                </div>
                <div style={{display:"flex", justifyContent:"space-between"}}>
                    <div>
                        <span>
                            Hay <Tag.CheckableTag checked>{ loading==true ? "--" : count}</Tag.CheckableTag>registros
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
