// import { URL_MEDIA } from '@/helpers/variables/urls';
// import { useAxiosDocuments } from '@/hooks/documents/useAxiosDocuments';
// import { IDocument } from '@/interfaces/documents';
// import { CloudUploadOutlined, UploadOutlined } from '@ant-design/icons';
// import { Button, Form, Modal, Tooltip, Upload, message } from 'antd';
// import axios from 'axios';
// import React, { useEffect, useState } from 'react';

// interface Props {
//     setChanges: React.Dispatch<React.SetStateAction<boolean>>;
//     record: IDocument;
// }

// export const AddNewDocumentVersionModal = ({ setChanges, record }: Props) => {

//     const [open, setOpen] = useState(false);
//     const [form] = Form.useForm();
//     const [loading, setLoading] = useState(false);

//     const [fileData, setFileData] = useState<File| null>(null);

//     const { edit } = useAxiosDocuments();

//     const onFinish = async( values: any) => {

//         if ( !!!fileData || values?.attachment?.length == 0 ) {
//             message.warning("No se pudo obtener el archivo");
//             return;
//         }

//         setLoading(true);
//         const newformData = new FormData();
//         newformData.append('document', `${record.id}`);
//         newformData.append('attachment', fileData);
//         newformData.append('state', `1`);


//         const formDataToEdit = new FormData();
//         formDataToEdit.append('version', `${(parseInt(record.version) + 1)}`);
//         if ( values?.attachment?.length > 0 ) formDataToEdit.append('attachment',values?.attachment[0].originFileObj);

//         const { status, fieldsErrors, editedDocument } = await edit(record.id, formDataToEdit);
//         if ( status && statusDocumentHistory ) setLoading(false);
//         if ( fieldsErrors ) form.setFields( fieldsErrors );
//         // if ( statusDocumentHistory === 201 && status === 200 ) {
//             message.success("Documento actualizado correctamente");
//             form.resetFields();
//             setOpen(false);
//             setChanges(prev => !prev);
//         }
//     };

//     const fetchFile = async () => {
//         try {
//             const response = await axios.get(`${URL_MEDIA}${record.a}`, {
//                 responseType: 'arraybuffer',  // Indica que esperamos un arreglo de bytes en la respuesta
//             });
    
//             // Crea un Blob a partir de los datos de la respuesta
//             const blob = new Blob([response.data], { type: 'application/pdf' });

//             const extension = record.attachment?.split('.').pop();

//             // Crea un objeto File a partir del Blob
//             const file = new File([blob], `${record.name}-${record.version+1}.${extension}`, { type: 'application/pdf' });

//             // Actualiza el estado con el objeto File
//             setFileData(file);

//         } catch (error) {
//             console.error('Error fetching file:', error);
//         }
//     };

//     const props = {
//         accept: ".pdf, .docx .xlsx, .pptx",
//         action: (file: File) => {
//             return new Promise<string>((resolve, reject) => {
//               if ( file.size > 15 * 1024 * 1024 ) {
//                 // Si el tamaño del archivo supera los 15MB, muestra un mensaje de error
//                 message.error("El archivo debe ser menor a 15MB");
//                 reject("");
//               } else {
//                 resolve("");
//               }
//             });
//         },
//         maxCount: 1,
//         onRemove: () => {
//         },
//     };
//     const normFile = (e:any) => {
//         if (Array.isArray(e)) {
//           return e;
//         }
//         return e?.fileList;
//     };

//     useEffect(() => {
//         fetchFile();
//     }, [ record ]);
    

//     return (
//         <div>
//             <Modal
//                 title = "Archivo observador"
//                 open={open}
//                 onCancel={()=> setOpen(false)}
//                 onOk={() => form.submit()}
//                 confirmLoading = {loading}
                
//             >
//                 <Form
//                     name = {`addDocumentVersion${record.id}`}
//                     layout='vertical'
//                     form = {form}
//                     onFinish={onFinish}
                    
//                 >
//                     <Form.Item name="attachment_observed"
//                         label = "Archivo"
//                         valuePropName = "attachment_observed" 
//                         getValueFromEvent = {normFile}
//                         rules={[
//                             { required: true, message: "Este campo es requerido"}
//                         ]}
//                     >
//                         <Upload {...props}>
//                             <Button icon = {<UploadOutlined />}>Subir archivo</Button>
//                         </Upload>
//                     </Form.Item>
//                 </Form>
//             </Modal>
//             <div>
//                 <Tooltip title="Agregar versión de documento">
//                     <Button
//                         icon = {<CloudUploadOutlined />}
//                         type='default'
//                         onClick={()=> setOpen(true)}
//                         title='Agregar versión'
//                     >
                        
//                     </Button>
//                 </Tooltip>
//             </div>
//         </div>
//     )
// };
