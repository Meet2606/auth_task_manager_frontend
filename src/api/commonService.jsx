import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

export const SWEET_SUCCESS = (message) => Swal.fire({ icon: 'success', title: message, showConfirmButton: false, timer: 2000 });
export const SWEET_ERROR = (message) => Swal.fire({ icon: 'error', title: message, showConfirmButton: false, timer: 2500 });
export const SWEET_CONFIRM = (title, text) => Swal.fire({ title, text, icon: 'warning', showCancelButton: true, confirmButtonColor: '#e74c3c', confirmButtonText: 'Yes, delete it!' });

export const TOAST_SUCCESS = (message) => toast.success(message);
export const TOAST_ERROR = (message) => toast.error(message);
