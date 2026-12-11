// login
export async function handleLogin(data) {
    try {
        const response = await fetch('http://localhost:5000/api/user/login', {
            method: "POST",
            credentials: 'include',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(data),
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

// Logout user
export async function handleLogout() {
    try {
        const response = await fetch('http://localhost:5000/api/user/logout', {
            method: "POST",
            credentials: 'include',
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}


// Verify login state
export async function handleVerifyUser() {
    try {
        // const token = localStorage.getItem('token');

        const response = await fetch('http://localhost:5000/api/user/verify', {
            method: "GET",
            credentials: 'include',
            // headers: {
            //     'authentication': `Berear ${token}`
            // }
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

// Fetch all department
export async function handleGetDepartments() {
    try {
        // const token = localStorage.getItem('token');

        const response = await fetch('http://localhost:5000/api/department', {
            method: "GET",
            credentials: 'include',
            // headers: {
            //     'authentication': `Berear ${token}`
            // }
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

// Delete existed department
export async function handleDeleteDepartment(id) {
    try {
        // const token = localStorage.getItem('token');

        const response = await fetch(`http://localhost:5000/api/department/${id}`, {
            method: "DELETE",
            credentials: 'include',
            // headers: {
            //     'authentication': `Berear ${token}`
            // }
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

// Create a department
export async function handleAddDepartment(data) {
    try {
        // const token = localStorage.getItem('token');

        const response = await fetch(`http://localhost:5000/api/department`, {
            method: "POST",
            credentials: 'include',
            headers: {
                // 'authentication': `Berear ${token}`,
                'content-type': 'application/json' 
            },
            body: JSON.stringify(data),
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

// get department by ID
export async function handleGetDepartmentById(id) {
    try {
        // const token = localStorage.getItem('token');

        const response = await fetch(`http://localhost:5000/api/department/${id}`, {
            method: "GET",
            credentials: 'include',
            // headers: {
            //     'authentication': `Berear ${token}`,
            // },
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

// Update Department By ID
export async function handleUpdateDepartmentById(id, data) {
    try {
        // const token = localStorage.getItem('token');

        const response = await fetch(`http://localhost:5000/api/department/${id}`, {
            method: "PUT",
            credentials: 'include',
            headers: {
                // 'authentication': `Berear ${token}`,
                'content-type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}


/* Employees Relates Api's here -------------------------------------------------------------------------------- */

export async function handlegetEmployees() {
    try {
        // const token = localStorage.getItem('token');

        const response = await fetch(`http://localhost:5000/api/employee`, {
            method: "GET",
            credentials: 'include',
            // headers: {
            //     'authentication': `Berear ${token}`,
            // },
        });

        const datas = await response.json();

        console.log("all employees get api: " + datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

export async function handlegetEmployeeById(id) {
    try {
        // const token = localStorage.getItem('token');

        const response = await fetch(`http://localhost:5000/api/employee/${id}`, {
            method: "GET",
            credentials: 'include',
            // headers: {
            //     'authentication': `Berear ${token}`,
            // },
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

export async function handleCreateEmployee(data) {
    try {
        // const token = localStorage.getItem('token');

        const response = await fetch(`http://localhost:5000/api/employee`, {
            method: "POST",
            credentials: 'include',
            headers: {
                // 'authentication': `Berear ${token}`,
                'content-type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

export async function handleDeleteEmployeeById(id) {
    try {
        // const token = localStorage.getItem('token');

        const response = await fetch(`http://localhost:5000/api/employee/${id}`, {
            method: "DELETE",
            credentials: 'include',
            // headers: {
            //     'authentication': `Berear ${token}`,
            // },
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

export async function handleUpdateEmployeeById(id, data) {
    try {
        // const token = localStorage.getItem('token');

        const response = await fetch(`http://localhost:5000/api/employee/${id}`, {
            method: "PUT",
            credentials: 'include',
            headers: {
                // 'authentication': `Berear ${token}`,
                'content-type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

/* -------------------------------------------------------------------------------- Employees Relates Api's here */

/* Employees Relates Api's here -------------------------------------------------------------------------------- */

export async function handleGetAllLeaves() {
    try {
        const response = await fetch(`http://localhost:5000/api/leave`, {
            method: "GET",
            credentials: 'include',
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Leave api error fetch error: ", error);
    }
}

export async function handleGetLeavesById(id) {
    try {
        const response = await fetch(`http://localhost:5000/api/leave/${id}`, {
            method: "GET",
            credentials: 'include',
        });

        const datas = await response.json();

        return datas;
    } catch (error) {
        console.log("Leave api error fetch error: ", error);
    }
}

// Deleting employee leave's by leave management
export async function handleDeleteEmployeeLeave(id) {
    try {
        const response = await fetch(`http://localhost:5000/api/leave/${id}`, {
            method: "DELETE",
            credentials: 'include',
        });

        const datas = await response.json();

        return datas;
    } catch (error) {
        console.log("Leave api error fetch error: ", error);
    }
}

export async function handleCreateEmployeeLeave(data) {
    try {
        const response = await fetch(`http://localhost:5000/api/leave`, {
            method: "POST",
            credentials: 'include',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const datas = await response.json();

        return datas;
    } catch (error) {
        console.log("Leave api error fetch error: ", error);
    }
}

export async function handleUpdateEmployeeLeave(id, data) {
    try {
        const response = await fetch(`http://localhost:5000/api/leave/${id}`, {
            method: "PUT",
            credentials: 'include',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const datas = await response.json();

        return datas;
    } catch (error) {
        console.log("Leave api error fetch error: ", error);
    }
}

/* -------------------------------------------------------------------------------- Employees Relates Api's here */


export async function handleGetAllComplaints() {
    try {
        const response = await fetch(`http://localhost:5000/api/complaint`, {
            method: "GET",
            credentials: 'include',
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

export async function handleCreateComplaint(data) {
    try {
        const response = await fetch(`http://localhost:5000/api/complaint`, {
            method: "POST",
            credentials: 'include',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

export async function handlegetAllAttendence(date) {
    try {
        const response = await fetch(`http://localhost:5000/api/attendence/${date}`, {
            method: "GET",
            credentials: 'include',
            headers: {
                'content-type': 'application/json'
            }
        });

        const datas = await response.json();

        console.log("attendence get api: " + datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

export async function handlegetCreateAttendence(records) {
    try {
        const response = await fetch(`http://localhost:5000/api/attendence`, {
            method: "POST",
            credentials: 'include',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(records)
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

export async function handlegetUpdateAttendence(records) {
    try {
        const response = await fetch(`http://localhost:5000/api/attendence`, {
            method: "PUT",
            credentials: 'include',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(records)
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

export async function handlegetAttendence() {
    try {
        const response = await fetch(`http://localhost:5000/api/attendence`, {
            method: "GET",
            credentials: 'include',
            headers: {
                'content-type': 'application/json'
            },
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}

export async function handlegetDashboardStat() {
    try {
        const response = await fetch(`http://localhost:5000/api/user/dashboardOverview`, {
            method: "GET",
            credentials: 'include',
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Login api error fetch error: ", error);
    }
}


// notice api's
export async function handleGetAllNotices() {
    try {
        const response = await fetch(`http://localhost:5000/api/notice`, {
            method: "GET",
            credentials: 'include',
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Notice api error fetch error: ", error);
    }
}

export async function handleCreateNotice(data) {
    try {
        const response = await fetch(`http://localhost:5000/api/notice`, {
            method: "POST",
            credentials: 'include',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const datas = await response.json();

        console.log(datas);

        return datas;
    } catch (error) {
        console.log("Notice api error fetch error: ", error);
    }
}