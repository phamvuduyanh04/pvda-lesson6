import React, { Component } from 'react';
import PvdaEventComp from './components/PvdaEventComp';
import PvdaEventCompClass from './components/PvdaEventCompClass';
import PvdaEventForm1 from './components/PvdaEventForm1';
import PvdaEventForm2 from './components/PvdaEventForm2';

class PvdaApp extends Component {
  render() {
    return (
       <div className='container border'>
          <h1 className='text-center'> Phạm Vũ Duy Anh <br/>ReactJs - Form - Event</h1>
          <hr/>

          <PvdaEventComp />

          <PvdaEventCompClass />

          <PvdaEventForm1 />

          <PvdaEventForm2 />
      </div>
    );
  }
}

export default PvdaApp;