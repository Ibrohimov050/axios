import React, { Component } from 'react';
import 'react-toastify/dist/ReactToastify.css';
import Crud from './Crud';
import 'bootstrap/dist/css/bootstrap-grid.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import ToastContainer from './ToastContainer';
import UseState from './UseState';



class App extends Component {
    render() {
        return (
            <div>
                <Crud/>
                <UseState/>

                <ToastContainer/>
            </div>
        );
    }
}

export default App;
