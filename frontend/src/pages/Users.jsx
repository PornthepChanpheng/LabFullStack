import { useState, useEffect } from 'react';
import api   from '../api/axios';
import Modal from '../components/Modal';

export default function Users() {
  const [users,   setUsers]   = useState([]);
  const [groups,  setGroups]  = useState([]);
  const [search,  setSearch]  = useState('');
  const [modal,   setModal]   = useState(null);
  const [current, setCurrent] = useState(null);
  const [form,    setForm]    = useState({ username: '', password: '', group_id: '' });
  const [error,   setError]   = useState('');

  const loadUsers = async (q = '') => {
    const res = q
      ? await api.get(`/users/search?q=${q}`)
      : await api.get('/users');
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
    api.get('/groups').then(r => setGroups(r.data));
  }, []);

  const openAdd = () => {
    setForm({ username: '', password: '', group_id: groups[0]?.group_id || '' });
    setError('');
    setModal('add');
  };

  const openEdit = (u) => {
    setCurrent(u);
    setForm({ username: u.username, password: '', group_id: u.group_id });
    setError('');
    setModal('edit');
  };

  const handleSave = async () => {
    if (!form.username.trim()) return setError('กรุณากรอกชื่อผู้ใช้งาน');
    if (modal === 'add' && !form.password) return setError('กรุณากรอกรหัสผ่าน');
    if (!form.group_id) return setError('กรุณาเลือกกลุ่ม');
    try {
      if (modal === 'add') {
        await api.post('/users', form);
      } else {
        await api.put(`/users/${current.user_id}`, form);
      }
      setModal(null);
      loadUsers(search);
    } catch (err) {
      setError(err.response?.data?.error || 'เกิดข้อผิดพลาด');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('ยืนยันการลบผู้ใช้งานนี้?')) return;
    await api.delete(`/users/${id}`);
    loadUsers(search);
  };

  const groupName = (id) => groups.find(g => g.group_id === id)?.group_name || '-';

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">ผู้ใช้งาน</h1>
          <p className="page-sub">จัดการบัญชีผู้ใช้งานทั้งหมดในระบบ</p>
        </div>
        <button className="btn-primary" onClick={openAdd}>+ เพิ่มผู้ใช้งาน</button>
      </div>

      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          placeholder="ค้นหาชื่อผู้ใช้ หรือกลุ่ม..."
          value={search}
          onChange={e => { setSearch(e.target.value); loadUsers(e.target.value); }}
        />
      </div>

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>ชื่อผู้ใช้งาน</th>
              <th>กลุ่ม</th>
              <th>วันที่สร้าง</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 && (
              <tr><td colSpan="5" className="empty-row">ไม่พบข้อมูล</td></tr>
            )}
            {users.map((u, i) => (
              <tr key={u.user_id}>
                <td className="td-num">{i + 1}</td>
                <td className="td-username">
                  <span className="avatar">{u.username[0].toUpperCase()}</span>
                  {u.username}
                </td>
                <td><span className={`badge badge-${u.group_id}`}>{u.group_name}</span></td>
                <td className="td-date">{new Date(u.created_at).toLocaleDateString('th-TH')}</td>
                <td className="td-actions">
                  <button className="btn-edit"   onClick={() => openEdit(u)}>✏️ แก้ไข</button>
                  <button className="btn-delete" onClick={() => handleDelete(u.user_id)}>🗑 ลบ</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal
          title={modal === 'add' ? 'เพิ่มผู้ใช้งานใหม่' : 'แก้ไขผู้ใช้งาน'}
          onClose={() => setModal(null)}
        >
          {error && <div className="form-error">{error}</div>}
          <div className="form-group">
            <label>ชื่อผู้ใช้งาน</label>
            <input
              value={form.username}
              onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
              placeholder="กรอกชื่อผู้ใช้งาน"
            />
          </div>
          <div className="form-group">
            <label>รหัสผ่าน {modal === 'edit' && <span className="label-hint">(เว้นว่างถ้าไม่เปลี่ยน)</span>}</label>
            <input
              type="password"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              placeholder={modal === 'edit' ? 'เว้นว่างถ้าไม่ต้องการเปลี่ยน' : 'กรอกรหัสผ่าน'}
            />
          </div>
          <div className="form-group">
            <label>กลุ่มผู้ใช้งาน</label>
            <select
              value={form.group_id}
              onChange={e => setForm(f => ({ ...f, group_id: e.target.value }))}
            >
              <option value="">-- เลือกกลุ่ม --</option>
              {groups.map(g => (
                <option key={g.group_id} value={g.group_id}>{g.group_name}</option>
              ))}
            </select>
          </div>
          <div className="modal-footer">
            <button className="btn-ghost" onClick={() => setModal(null)}>ยกเลิก</button>
            <button className="btn-primary" onClick={handleSave}>บันทึก</button>
          </div>
        </Modal>
      )}
    </div>
  );
}