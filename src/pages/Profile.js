import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuthContext } from '../context/authContext';
import secureLocalStorage from 'react-secure-storage';
import { toast, ToastContainer } from 'react-toastify';

const Profile = () => {
    const { getAuth } = useAuthContext();
    const auth = getAuth();

    const [formData, setFormData] = useState({
        id: auth?.id || '',
        fname: auth?.fname || '',
        lname: auth?.lname || '',
        dob: auth?.dob || '',
        gender: auth?.gender || '',
        email: auth?.email || '',
        address: auth?.address || '',
        city: auth?.city || '',
        country: auth?.country || '',
        about: auth?.about || '',
        photo: auth?.photo || ''
    });

    const [imageFile, setImageFile] = useState(null);
    const [previewImage, setPreviewImage] = useState(auth?.photo || null);
    const [loading, setLoading] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => setPreviewImage(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const submitData = new FormData();
            submitData.append("id", formData.id);
            submitData.append("fname", formData.fname);
            submitData.append("lname", formData.lname);
            submitData.append("dob", formData.dob);
            submitData.append("gender", formData.gender);
            submitData.append("address", formData.address);
            submitData.append("city", formData.city);
            submitData.append("country", formData.country);
            submitData.append("about", formData.about);
            if (imageFile) {
                submitData.append("photo", imageFile);
            }
            const res = await axios.post(`${process.env.REACT_APP_API_URL}update-user`, submitData);
            if (res.data.data.message === 'Success') {
                toast.success("Profile updated successfully");
                secureLocalStorage.setItem("user", JSON.stringify(res.data.data.attributes));
                window.location.reload();
            } else {
                toast.error(res.data.message || "Update failed");
            }
        } catch (error) {
            console.error("Error updating profile:", error);
            toast.error("Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboar_page-content profile_form_wrpr">
            <div className='row'>
                <div className='col-lg-12 mb-5'>
                    <h2>Profile Settings</h2>
                    <p>Manage your personal information and preferences</p>
                </div>
            </div>
            <form onSubmit={handleSubmit}>
                <div className='row'>
                    <div className='col-md-12 mb-4'>
                        <div className="profile_img_wrp">
                            {
                                previewImage && previewImage !== "https://samerchoucairconsulting.net/backend/" ? (
                                    <img src={previewImage} alt="Profile" className="prof_img" />
                                ) : (
                                    <span className='profile_img'>
                                        {formData.fname?.[0]}{formData.lname?.[0]}
                                    </span>
                                )
                            }
                            <div>
                                <p className='mb-2'>Profile Photo</p>
                                <label className="profile_image_upload_btn btn btn-primary px-4">
                                    <i className="fa-solid fa-upload"></i> Upload
                                    <input type="file" accept="image/*" hidden onChange={handleImageChange} />
                                </label>
                            </div>
                        </div>
                    </div>
                    <div className='col-md-12'>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label">First Name</label>
                                <input type="text" className="form-control" name="fname" value={formData.fname} onChange={handleInputChange} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Last Name</label>
                                <input type="text" className="form-control" name="lname" value={formData.lname} onChange={handleInputChange} />
                            </div>
                            {/* <div className="col-md-6">
                                <label className="form-label">Phone</label>
                                <input type="tel" className="form-control" name="phone" value={formData.phone} onChange={handleInputChange} />
                            </div> */}
                            <div className="col-md-4">
                                <label className="form-label">Email</label>
                                <input type="email" className="form-control" name="email" value={formData.email} disabled />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label">Date of Birth</label>
                                <input type="date" className="form-control" name="dob" value={formData.dob} onChange={handleInputChange} />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label">Gender</label>
                                <select className="form-control" name="gender" value={formData.gender} onChange={handleInputChange}>
                                    <option value="">Select</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div className="col-md-12">
                                <label className="form-label">Address</label>
                                <input type="text" className="form-control" name="address" value={formData.address} onChange={handleInputChange} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Country</label>
                                <input type="text" className="form-control" name="country" value={formData.country} onChange={handleInputChange} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">City</label>
                                <input type="text" className="form-control" name="city" value={formData.city} onChange={handleInputChange} />
                            </div>
                            {/* <div className="col-md-4">
                                <label className="form-label">Zip Code</label>
                                <input type="text" className="form-control" name="zip" value={formData.zip} onChange={handleInputChange} />
                            </div> */}
                            <div className="col-md-12">
                                <label className="form-label">About</label>
                                <textarea className="form-control" name="about" value={formData.about} onChange={handleInputChange} rows={4}></textarea>
                            </div>
                        </div>
                        <div className="mt-4">
                            <button type="submit" className="btn btn-primary px-4" disabled={loading}>
                                {loading ? 'Updating...' : 'Update Profile'}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
            <ToastContainer position="top-right" autoClose={3000} />
        </div>
    );
};

export default Profile;
