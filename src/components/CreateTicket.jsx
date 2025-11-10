import React, { useState } from 'react';

function CreateTicket({ onCreateTicket, onBack }) {
  const [formData, setFormData] = useState({
    nama: '',
    asrama: '',
    lantai: '',
    deskripsi: '',
    status: 'Antrian',
    foto: null,
    noWa: ''
  });
  
  const [preview, setPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Removed static options - now free input

  const generateTicketId = () => {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = today.getFullYear();
    
    // Generate a random number for the sequence
    const sequence = String(Math.floor(Math.random() * 999) + 1).padStart(3, '0');
    
    return `#${day}${month}${year}-${sequence}`;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert('File terlalu besar! Maksimal 10MB');
        return;
      }

      // Check file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'video/mp4', 'video/avi', 'video/mov'];
      if (!allowedTypes.includes(file.type)) {
        alert('Format file tidak didukung! Gunakan JPG, PNG, MP4, AVI, atau MOV');
        return;
      }

      setFormData(prev => ({
        ...prev,
        foto: file
      }));

      // Create preview for images
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => setPreview(e.target.result);
        reader.readAsDataURL(file);
      } else {
        setPreview('video');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const ticketData = {
        ...formData,
        ticketId: generateTicketId(),
        tanggalPelaporan: new Date().toISOString().split('T')[0],
        assignedTo: 'Admin',
        rating: 0
      };

      await onCreateTicket(ticketData);
      
      // Reset form
      setFormData({
        nama: '',
        asrama: '',
        lantai: '',
        deskripsi: '',
        status: 'Antrian',
        foto: null,
        noWa: ''
      });
      setPreview(null);
      
      alert('Ticket berhasil dibuat!');
      
      // Navigate back to dashboard if onBack is provided
      if (onBack) {
        onBack();
      }
    } catch (error) {
      console.error('Error creating ticket:', error);
      alert('Gagal membuat ticket. Silakan coba lagi.');
    }

    setIsSubmitting(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-800">Create New Ticket</h1>
          <p className="text-gray-600 mt-1">Fill in the details below to create a new help desk ticket</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Nama */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Lengkap <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="nama"
                value={formData.nama}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Masukkan nama lengkap"
                required
              />
            </div>

            {/* No WA */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                No WhatsApp <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="noWa"
                value={formData.noWa}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="08xxxxxxxxxx"
                required
              />
            </div>

            {/* Asrama */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Asrama <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="asrama"
                value={formData.asrama}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Contoh: Asrama A, Wisma Hijau, dll"
                required
              />
            </div>

            {/* Lantai */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Lantai <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="lantai"
                value={formData.lantai}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Contoh: Lantai 1, Lt 2, Basement, dll"
                required
              />
            </div>

            {/* Tanggal Pelaporan (Read-only) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tanggal Pelaporan
              </label>
              <input
                type="date"
                value={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                readOnly
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="Antrian">Antrian</option>
                <option value="Progress">Progress</option>
                <option value="Pending">Pending</option>
                <option value="Selesai">Selesai</option>
              </select>
            </div>
          </div>

          {/* Deskripsi */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Deskripsi Masalah <span className="text-red-500">*</span>
            </label>
            <textarea
              name="deskripsi"
              value={formData.deskripsi}
              onChange={handleInputChange}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Jelaskan masalah yang dialami secara detail..."
              required
            />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Foto/Video (Opsional)
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <input
                type="file"
                onChange={handleFileChange}
                accept="image/*,video/*"
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer flex flex-col items-center"
              >
                <div className="text-4xl text-gray-400 mb-2">📁</div>
                <div className="text-sm text-gray-600 mb-1">
                  Klik untuk upload foto atau video
                </div>
                <div className="text-xs text-gray-500">
                  Maksimal 10MB (JPG, PNG, MP4, AVI, MOV)
                </div>
              </label>

              {preview && (
                <div className="mt-4">
                  {preview === 'video' ? (
                    <div className="text-green-600 flex items-center justify-center">
                      <span>📹 Video uploaded successfully</span>
                    </div>
                  ) : (
                    <img
                      src={preview}
                      alt="Preview"
                      className="max-w-xs max-h-32 mx-auto rounded-lg"
                    />
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              onClick={() => {
                setFormData({
                  nama: '',
                  asrama: '',
                  lantai: '',
                  deskripsi: '',
                  status: 'Antrian',
                  foto: null,
                  noWa: ''
                });
                setPreview(null);
              }}
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Creating...' : 'Create Ticket'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTicket;