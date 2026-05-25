import React, { useState } from 'react'

function UseState() {
    const [inputValue, setInputValue] = useState();
    const [summa, setSum]=useState('0');
    function canculate(e) {
        e.preventDefault();
        let a=e.target.a.value;
        let b=e.target.b.value;
        let oper=e.target.oper.value;
        let sum= 0;
        if(oper.value==="+"){
            sum=a+b;
        }
        if(oper.value==="/"){
            sum=a/b;
        }
        if(oper.value==="-"){
            sum=a-b;
        }
        if(oper.value==="*"){
            sum=a*b;
        }
        setSum(sum);
        
    }
    console.log(setSum);
    return (
        <div className='container shadow-sm p-4'>
            <div className='row justify-content-between'>
                <div className='col-6'>
                    <div className='form-control'>
                        <input className='form-control' type='text' onChange={(e) => setInputValue(e.target.value)} />
                    </div>

                </div>
                <button className='btn btn-info p-2 m-2 col-4'>
                    Qo‘shish
                </button>
            </div>
            <h4>
                {inputValue}
            </h4>
            <div className='row shadow-lg rounded-4 justify-content-around'>
                <div className='col-6  p-2'>
                    <form>
                        <h4 className='text-center'>Hisoblash uchun</h4>
                        <div>
                            <label className='m-2 text-uppercase fw-bold fst-italic'>Birinchi sonni kiriting!</label>
                            <div>
                                <input type='number' name='a' className='form-control' placeholder='Faqat son kiritish mumkin' />
                            </div>
                        </div>
                        <div>
                            <label className='m-2 text-uppercase fw-bold fst-italic'>Ikkinchi sonni kiriting!</label>
                            <div>
                                <input type='number' name='b' className='form-control' placeholder='Faqat son kiritish mumkin' />
                            </div>
                        </div>
                        <div>
                            <label className='m-2 text-uppercase fw-bold fst-italic'>Amallardan kerakligini tanlang!</label>
                            <div>
                                <select className='form-select mb-3' name='oper'>
                                    <option className='form-control' value="">
                                        tanlang
                                    </option>
                                    <option className='form-control' value="+">
                                        +
                                    </option>
                                    <option className='form-control' value="-">
                                        -
                                    </option>
                                    <option className='form-control' value="*">
                                        *
                                    </option>
                                    <option className='form-control' value="/">
                                        /
                                    </option>
                                </select>
                            </div>
                        </div>
                    </form>
                </div>
                <div className='col-4 p-2 d-flex justify-content-center align-items-center'>
                    <button className='btn btn-info p-2 col-8' onClick={canculate}>
                        Hisoblash
                    </button>
                </div>

                <div>
                    <h4 className='form-control'>{summa}</h4>
                </div>
            </div>

        </div>
    )
}
export default UseState;