
import FormFormik from './components/Form'


function App() {
 
  const submit=(data) => {
    console.log('data: ', data);
    
}
  return (
    <>
      <FormFormik submit={submit} />
    </>
  )
}

export default App
