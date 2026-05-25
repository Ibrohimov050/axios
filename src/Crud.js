import React, { Component } from 'react';
import './Crud.scss';
import 'bootstrap/dist/css/bootstrap-grid.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';


class Crud extends Component {

    state = {
        test: [],
        loader: false,
        updateModal: false,
        updateUser: {},
        updateItem: -1,
    };


    toggleUpdate = () => {
        this.setState({ updateModal: !this.state.updateModal });
    };

    deleteUser = (id) => {
        if (window.confirm("Haqiqatan ham ushbu ma'lumotni o'chirmoqchimisiz?")) {
            axios.delete(`https://69980159d66520f95f164517.mockapi.io/test/${id}`)
                .then((res) => {
                    toast.error("Ma'lumot muvaffaqiyatli o'chirildi!");
                    this.getAllUsers();
                })
                .catch((error) => {
                    toast.error("O'chirishda xatolik yuz berdi!");
                });
        }
    }
    getAllUsers = () => {
        this.setState({
            loader: true
        });
        axios.get('https://69980159d66520f95f164517.mockapi.io/test')
            .then((res) => {
                this.setState({
                    loader: false,
                    test: res.data
                })
            })
            .catch((error) => {
                this.setState({
                    loader: false
                });
            })
    };

    componentDidMount() {
        toast.info("Sahifa yuklandi!");
        this.getAllUsers();
    }

    addNewUser = (e) => {
        e.preventDefault();
        const region = e.target.region.value;
        if (region === "tanlang") {
            toast.warning("Iltimos, viloyatingizni tanlang!");
            return;
        }

        if (!e.target.gender.value) {
            toast.warning("Iltimos, jinsingizni belgilang!");
            return;

        }

        let newUser = {
            firstName: e.target.firstName.value,
            lastName: e.target.lastName.value,
            age: e.target.age.value,
            email: e.target.email.value,
            isMarried: e.target.isMarried.checked,
            region: e.target.region.value,
            gender: e.target.gender.value,

        }
        axios.post('https://69980159d66520f95f164517.mockapi.io/test', newUser)
            .then((res) => {
                toast.success("Yangi foydalanuvchi muvofaqqiyatli qo‘shildi !")
                this.getAllUsers()
            })
            .catch((error) => {
                toast.error("Xatolik yuz berdi !!!")
            });
        e.target.reset();

    };

    
    editUser = (user) => {
        this.setState({
            updateModal: true,
            updateUser: user, 
            updateItem: user.id
        });
    }

    
    saveUpdatedUser = (e) => {
        e.preventDefault();
        const id = this.state.updateItem;

        const updatedData = {
            firstName: e.target.firstName.value,
            lastName: e.target.lastName.value,
            age: e.target.age.value,
            email: e.target.email.value,
            isMarried: e.target.isMarried.checked,
            region: e.target.region.value,
            gender: e.target.gender.value,
        };

        axios.put(`https://69980159d66520f95f164517.mockapi.io/test/${id}`, updatedData)
            .then(() => {
                toast.success("Ma'lumot muvaffaqiyatli yangilandi!");
                this.toggleUpdate(); // Modalni yopish
                this.getAllUsers();  // Jadvalni yangilash
            })
            .catch(() => toast.error("Yangilashda xatolik!"));
    }
    render() {
        const { test, loader, updateUser, updateModal } = this.state;
        return (
            <div className='row m-5'>
                {console.log(test)}
                <Modal isOpen={updateModal} toggle={this.toggleUpdate} size="lg">
                    <ModalHeader toggle={this.toggleUpdate}>
                        Ma‘lumotlarni o‘zgartirish: {updateUser.firstName} {updateUser.lastName}
                    </ModalHeader>
                    <ModalBody>
                        <form id="updateForm" onSubmit={this.saveUpdatedUser}>
                            <div className="row">
                                <div className="col-md-6">
                                    <label>Ism</label>
                                    <input
                                        className='form-control mb-3'
                                        name="firstName"
                                        defaultValue={updateUser.firstName}
                                        required
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label>Familya</label>
                                    <input
                                        className='form-control mb-3'
                                        name="lastName"
                                        defaultValue={updateUser.lastName}
                                        required
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label>Yosh</label>
                                    <input
                                        className='form-control mb-3'
                                        name="age"
                                        type="number"
                                        defaultValue={updateUser.age}
                                        required
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label>Email</label>
                                    <input
                                        className='form-control mb-3'
                                        name="email"
                                        type="email"
                                        defaultValue={updateUser.email}
                                        required
                                    />
                                </div>
                                <div className="col-md-12">
                                    <label>Viloyat</label>
                                    <select
                                        name="region"
                                        className="form-select mb-3"
                                        defaultValue={updateUser.region}
                                    >
                                        <option value="Navoiy">Navoiy</option>
                                        <option value="Buxoro">Buxoro</option>
                                        <option value="Andijon">Andijon</option>
                                        <option value="Fargona">Farg‘ona</option>
                                        <option value="Toshkent">Toshkent</option>
                                    </select>
                                </div>
                                <div className="col-md-6">
                                    <h6>Jinsi</h6>
                                    <div className="d-flex gap-3">
                                        <label>
                                            <input
                                                type="radio"
                                                name="gender"
                                                value="men"
                                                defaultChecked={updateUser.gender === 'men'}
                                            /> Erkak
                                        </label>
                                        <label>
                                            <input
                                                type="radio"
                                                name="gender"
                                                value="women"
                                                defaultChecked={updateUser.gender === 'women'}
                                            /> Ayol
                                        </label>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <h6>Oilaviy holati</h6>
                                    <div className="form-check">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            name="isMarried"
                                            id="editIsMarried"
                                            defaultChecked={updateUser.isMarried}
                                        />
                                        <label className="form-check-label" htmlFor="editIsMarried">
                                            Oilali
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </ModalBody>
                    <ModalFooter>
                        <button type="button" className='btn btn-secondary' onClick={this.toggleUpdate}>
                            BEKOR QILISH
                        </button>
                        <button type="submit" form="updateForm" className='btn btn-warning'>
                            SAQLASH
                        </button>
                    </ModalFooter>
                </Modal>
                <div className='col-xl-3 mt-2'>
                    <div className='card'>
                        <div className='card-header bg-dark text-center text-light'>
                            <h4>Ro‘yxatdan o‘tish</h4>
                        </div>
                        <div className='card-body'>
                            <form onSubmit={this.addNewUser}>
                                <label htmlFor='firstName'>Isminizni kiring! </label>
                                <input className='form-control mb-3'
                                    required={true}
                                    id='firstName'
                                    name='firstName'
                                    type='text' />
                                <label htmlFor='lastName'>Familyangizni kiring! </label>
                                <input className='form-control mb-3'
                                    required={true}
                                    id='lastName'
                                    name='lastName'
                                    type='text' />
                                <label htmlFor='age'>Yoshingizni kiring! </label>
                                <input className='form-control mb-3'
                                    required={true}
                                    id='age'
                                    name='age'
                                    type='number' />
                                <label htmlFor='email'>Elektron pochtangizni kiring! </label>
                                <input className='form-control mb-3'
                                    required={true}
                                    id='email'
                                    name='email'
                                    type='email' />

                                <div className="form-check mb-3">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        id="isMarried"
                                        name="isMarried"
                                        style={{ cursor: "pointer", transform: "scale(1.3)" }}
                                    />
                                    <label className="form-check-label ms-1" htmlFor="isMarried" style={{ cursor: "pointer" }}>
                                        Oilalimisiz?
                                    </label>
                                </div>
                                <label htmlFor='region' className='d-block mt-2'>Viloyatingizni kiritng! </label>
                                <select id='region' name='region' className='form-select mb-1'>
                                    <option value="tanlang">tanlang</option>
                                    <option value="Navoiy">Navoiy</option>
                                    <option value="Buxoro">Buxoro</option>
                                    <option value="Andijon">Andijon</option>
                                    <option value="Fargona">Farg‘ona</option>
                                    <option value="Toshkent">Toshkent</option>
                                </select>
                                <h6 className='mt-3'>Jinsi</h6>
                                <input
                                    className='ms-1'
                                    name='gender'
                                    value="men"
                                    id='men'
                                    type='radio' />
                                <label htmlFor='men'>Erkak</label>
                                <input
                                    className='ms-5'
                                    name='gender'
                                    value="women"
                                    id='women'
                                    type='radio' />
                                <label htmlFor='women'>Ayol</label>
                                <button type='submit' className='btn btn-dark d-block w-100 mt-4'>
                                    Ro‘yxatdan o‘tish
                                </button>


                            </form>

                        </div>

                    </div>

                </div>
                <div className='col-xl-9 mt-2'>
                    <table className='table table-dark table-bordered table-hover table-striped'>
                        <thead>
                            <tr className='text-center'>
                                <th>Tr</th>
                                <th>Ism</th>
                                <th>Familya</th>
                                <th>Yosh</th>
                                <th>Pochta</th>
                                <th>Oilalimi</th>
                                <th>Viloyati</th>
                                <th>Jinsi</th>
                                <th>Harakati</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loader ? <span className='loader' /> :
                                <>
                                    {test.map((item,index) => (
                                        <tr key={item.id}>
                                            <td>{index+1}</td>
                                            <td>{item.firstName}</td>
                                            <td>{item.lastName}</td>
                                            <td>{item.age}</td>
                                            <td>{item.email}</td>
                                            <td>{item.isMarried ? "HA" : "YO‘Q"}</td>
                                            <td>{item.region}</td>
                                            <td>{item.gender === 'men' ? 'Erkak' : 'Ayol'}</td>
                                            <td>
                                                <button className='btn btn-danger btn-sm' onClick={() => this.deleteUser(item.id)}>Delete</button>
                                                <button className='btn btn-warning btn-sm ms-2' onClick={() => this.editUser(item)}>Edit</button>
                                            </td>

                                        </tr>


                                    ))}
                                </>
                            }
                        </tbody>
                    </table>

                </div>

            </div>
        );
    }
}

export default Crud;
