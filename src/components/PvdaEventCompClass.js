import React, { Component } from 'react';

class PvdaEventCompClass extends Component {

    pvda_Func1 = ()=>{
        alert("Hàm không có tham số")
    }

    pvda_Func2 = (param)=>{
        alert("Hàm có tham số:\n"+ param)
    }

    render() {
        return (
            <div>
                <h2>Event in class component</h2>
                <button onClick={this.pvda_Func1}>Click</button>
                <button onClick={()=>this.pvda_Func2("Phạm Vũ Duy Anh")}>Click Param</button>
            </div>
        );
    }
}

export default PvdaEventCompClass;