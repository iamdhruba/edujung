import { Router } from 'express';
import fs from 'fs';
import { upload } from '../middleware/upload';
import { requireAuth } from '../middleware/auth';
import { uploadToCloud, isCloudinaryEnabled } from '../utils/cloudinary';

const router = Router();

router.post('/', requireAuth, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded' });
    }

    let url = `/uploads/${req.file.filename}`;

    if (isCloudinaryEnabled) {
      try {
        const cloudUrl = await uploadToCloud(req.file.path);
        url = cloudUrl;
        fs.unlinkSync(req.file.path);
      } catch (cloudErr: any) {
        console.error('Cloudinary upload failed, using local file', cloudErr.message);
      }
    }

    res.json({ url });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
