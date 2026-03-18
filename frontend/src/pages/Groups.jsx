import { useState, useEffect } from 'react';
import api   from '../api/axios';
import Modal from '../components/Modal';

export default function Groups() {
  const [groups,  setGroups]  = useState([]);
  const [search,  setSearch]  = useState('');
  const [modal,   setModal]   = useState(null); // null | 'add' | 'edit'
  const [current, setCurrent] = useState(null);
  const [form,    setForm]    = useState({ group_name: '' });
  const [error,   setError]   = useState('');

  const load = async (q = '') => {
    const res = q
      ? await api.get(`/groups/search?q=${q}`)
      : await api.get('/groups');
    setGroups(res.data);
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => {
    setForm({ group_name: '' });
    setError('');
    setModal('add');
  };

  const openEdit = (g) => {
    setCurrent(g);
    setForm({ group_name: g.group_name });
    setError('');
    setModal('edit');
  };

  const handleSave = async () => {
    if (!form.group_name.trim()) return setError('กรุณากรอกชื่อกลุ่ม');
    try {
      if (modal === 'add') {
        await api.post('/groups', form);
      } else {
        await api.put(`/groups/${current.group_id}`, form);
      }
      setModal(null);
      load(search);
    } catch (err) {
      setError(err.response?.data?.error || 'เกิดข้อผิดพลาด');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('ยืนยันการลบกลุ่มนี้?')) return;
    try {
      await api.delete(`/groups/${id}`);
      load(search);
    } catch (err) {
      alert(err.response?.data?.error || 'ลบไม่ได้ เนื่องจากมีผู้ใช้งานในกลุ่มนี้');
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">กลุ่มผู้ใช้งาน</h1>
          <p className="page-sub">จัดการกลุ่มสิทธิ์ของระบบ</p>
        </div>
        <button className="btn-primary" onClick={openAdd}>+ เพิ่มกลุ่ม</button>
      </div>

      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          placeholder="ค้นหากลุ่ม..."
          value={search}
          onChange={e => { setSearch(e.target.value); load(e.target.value); }}
        />
      </div>

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>ชื่อกลุ่ม</th>
              <th>วันที่สร้าง</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {groups.length === 0 && (
              <tr><td colSpan="4" className="empty-row">ไม่พบข้อมูล</td></tr>
            )}
            {groups.map((g, i) => (
              <tr key={g.group_id}>
                <td className="td-num">{i + 1}</td>
                <td><span className="badge badge-group">{g.group_name}</span></td>
                <td className="td-date">{new Date(g.created_at).toLocaleDateString('th-TH')}</td>
                <td className="td-actions">
                  <button className="btn-edit"   onClick={() => openEdit(g)}>✏️ แก้ไข</button>
                  <button className="btn-delete" onClick={() => handleDelete(g.group_id)}>🗑 ลบ</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal title={modal === 'add' ? 'เพิ่มกลุ่มใหม่' : 'แก้ไขกลุ่ม'} onClose={() => setModal(null)}>
          {error && <div className="form-error">{error}</div>}
          <div className="form-group">
            <label>ชื่อกลุ่ม</label>
            <input
              value={form.group_name}
              onChange={e => setForm({ group_name: e.target.value })}
              placeholder="เช่น Administrator, Staff..."
            />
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