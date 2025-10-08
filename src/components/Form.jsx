import css from './Form.module.css'
import { Formik,Form, Field,ErrorMessage} from 'formik';
import *as Yup from 'yup'
const validationShama = Yup.object().shape({
    name: Yup.string().min(2, 'Min 2').max(10).required('required'),
    email: Yup.string().min(2, 'Min 2').email('Invalid email').required('required'),
    address: Yup.string().min(2, 'Min 5').max(20).required('required'),
    role: Yup.string().min(2, 'Min 2').max(10).required('required'),
}) 
    


const FormFormik = ({submit}) => {

    
    // const handleSubmit(e) = {
    //     e.preventDefault()
    //     submit(state)

    //     setStete(initialValues)
    // }

    
  return (
      <Formik initialValues={{
          name: '',
          email: '',
          address: '',
          role:'guest'
      }}
          onSubmit={(values, actions) => {
              actions.resetForm()
          submit(values);
          
          }}
      validationSchema={validationShama}>
          <Form className={css.form} >
              <label>
                 Name:
                   <Field type='text' name='name' />
              </label>
              <ErrorMessage name='name' component='span'/>
              <label>
                  Email:
                 <Field type='text' name='email' /> 
              </label>
              <ErrorMessage name='email' component='span'/>
              <label>
                  Your address:
                  <Field type='text' name='address' />
             </label>
              
              <ErrorMessage name='address' component='span'/>
              <label>Role: 
                   <Field as='select' name='role' >
                  <option value="user">User</option>
                  <option value="guest">Guest</option>
                  <option value="admin">Admin</option>
              </Field>
             </label>
             
              <ErrorMessage name='role' component='span'/>
              <br />
              <button type='submit'>Submit</button>
      </Form>
    </Formik>
   
    
  )
}

export default FormFormik
