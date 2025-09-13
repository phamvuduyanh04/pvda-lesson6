import React from 'react'

export default function PvdaEventComp() {

    const pvda_Func1 = ()=>{
        alert("Xin chào")
    }
    const pvda_Func2 = (param)=>{
        alert(param)
    }
    return (
        <div>
        <h1>Event - Component Function</h1>
            <button onClick={pvda_Func1}>Click Here</button>
            
            {/* gọi lần đầu tiên và duy nhất khi load */}
            {/* <button onClick={pvda_Func1()}>Click Here</button>ss */}

            {/* gọi hàm có tham số */}
            <button onClick={()=>pvda_Func2('Phạm Vũ Duy Anh')}>Click Here Param</button>

        </div>
    )
}
