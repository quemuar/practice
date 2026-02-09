import HeaderComponent from './components/Header';
import BodyComponent from './components/Body';
import ServicesComponent from './components/Services';
import KeyComponent from './components/Key';
import './index.css'
function App() {
  return (
    <div className='flex flex-col items-center'>
      <BodyComponent />
      <ServicesComponent />
      <KeyComponent />
    </div>
  )
}

export default App





// import HeaderComponent from './components/Header';
// import BodyComponent from './components/Body';
// import ServicesComponent from './components/Services';
// import KeyComponent from './components/Key';
// import './index.css'
// export default function App() {
//   return (
//     <div className='flex flex-col items-center'>
//       <BodyComponent />
//       <ServicesComponent />
//       <KeyComponent />
//     </div>
//   )
// }