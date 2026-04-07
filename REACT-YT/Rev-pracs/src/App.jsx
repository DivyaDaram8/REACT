import React from 'react';
import UseState1 from "./components/USESTATE/UseState1";
import UseState2 from "./components/USESTATE/UseState2";
import UseState3 from "./components/USESTATE/UseState3";
import UseState4 from "./components/USESTATE/UseState4";
import CondRend1 from './components/COND-REND/CondRend1';
import Comp1 from './components/PROPS/Comp1';
import Comp2 from './components/PROPS/Comp2';
import Comp3 from './components/PROPS/Comp3';
import Layout from './components/PROPS/Layout';
import Header from './components/PROPS/Header';
import Footer from './components/PROPS/Footer';
import Parent from './components/PROPS/Parent';
import Styles from './components/STYLE_FOLDER/Styles';
import Styles2 from './components/STYLE_FOLDER/Styles2';
import UseState5 from './components/USESTATE/UseState5';
import DataFetcher from './components/USEEFFECTS/DataFetcher';
import AutoInc from './components/USEEFFECTS/AutoInc';
import Count from './components/USEREDUCER/Count';
import SingleStateUR from './components/USEREDUCER/SingleStateUR';
import Counter from './components/USEREF/Counter';
import Focus from './components/USEREF/Focus';
import Ex1 from './components/CUSTOMHOOK/Ex1';
import ExId from './components/USEID/Ex1';
import Parent1 from './components/USECONTEXT/Parent';

function App() {  
  return (
    <>
    {/*------------------------------ USE STATE-------------------------------- */}
      {/* <UseState1 />
      <UseState2 /> */}
      {/* <UseState3 /> */}
      {/* <UseState4 /> */}

      {/* <UseState5 /> */}

      {/* ----------------------------CONDITONAL RENDERING-------------------------- */}
      {/* <CondRend1 /> */}


      {/* -------------------------------------------PROPS------------------------------------------------------- */}
       {/* <Comp1 name = "Divya" /> */}

      {/* <Comp2 name = "Div" age = "99" /> */}
      
      {/* <Comp3>Click the Button(it is passed as children prop)</Comp3> */}

      {/* Passed Header and Footer components, along with text, as children to the Layout component */}

        {/* <Layout>
            <Header/>
            "Main Content here"
            <Footer />
        </Layout> */}

          {/* <Parent /> */}



          {/* ----------------------------------------STYLES------------------------------------------------------ */}
          <Styles />

          {/* <Styles2/> */}


          {/* ----------------------------------------USE EFFECT---------------------------------------------------- */}
          {/* <DataFetcher /> */}
          {/* <AutoInc /> */}



          {/* ----------------------------------------USE REDUCER---------------------------------------------------- */}
          {/* <Count /> */}
          {/* <SingleStateUR /> */}

          {/* ----------------------------------------USE REF---------------------------------------------------------- */}

          {/* <Counter /> */}
          {/* <Focus /> */}

          {/* -----------------------------------------CUSTOM HOOK------------------------------------------------------ */}
          {/* <Ex1 /> */}

          {/*---------------------------------------------USE ID---------------------------------------------------------- */}
          {/* <ExId /> */}
          {/* <Parent1 /> */}
    </>
  )
}

export default App