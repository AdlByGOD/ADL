# Deployment Guide for ADL Car Detailing Website

## Prerequisites
- GitHub account
- Vercel account (free)
- PostgreSQL database (Supabase, Railway, or Heroku)
- Cloudinary account (for image uploads)

## Step 1: Prepare Your Repository

1. Ensure all files are committed:
```bash
git add .
git commit -m "Final ADL deployment ready"
git push origin main
```

## Step 2: Setup PostgreSQL Database

### Option A: Using Supabase (Recommended)
1. Go to https://supabase.com
2. Sign up and create a new project
3. Get your DATABASE_URL from Project Settings > Database
4. Save it for environment setup

### Option B: Using Railway
1. Go to https://railway.app
2. Create new project > PostgreSQL
3. Get connection string from Variables

## Step 3: Setup Cloudinary (Image Uploads)

1. Go to https://cloudinary.com
2. Sign up and create an account
3. Get your API credentials from Dashboard
4. You'll need: CLOUD_NAME, API_KEY, API_SECRET

## Step 4: Deploy on Vercel

1. Go to https://vercel.com
2. Click "New Project"
3. Import your GitHub repository
4. Add environment variables:

```
DATABASE_URL=postgresql://...
JWT_SECRET=your_super_secret_key_here
DARSJA_CONSUMER_KEY=your_daraja_key
DARSJA_CONSUMER_SECRET=your_daraja_secret
DARSJA_SHORTCODE=your_shortcode
DARSJA_PASSKEY=your_passkey
DARSJA_ENVIRONMENT=production
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
ADMIN_EMAILS=admin@adldetailing.co.ke
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

5. Click "Deploy"

## Step 5: Run Database Migrations

After deployment, run migrations:

```bash
npx prisma migrate deploy
```

## Step 6: Setup Custom Domain (Optional)

1. In Vercel project settings
2. Go to Domains
3. Add your custom domain
4. Update DNS records as instructed

## Step 7: Setup Admin Account

1. Register through the website
2. Get your email from the database
3. Add your email to ADMIN_EMAILS environment variable
4. Redeploy

## Step 8: Configure M-Pesa Daraja

1. Go to https://developer.safaricom.co.ke
2. Create an account
3. Get your API credentials
4. For production, you'll need:
   - Business shortcode
   - M-Pesa passkey
   - Consumer key and secret
5. Update environment variables

## Step 9: Enable SSL/Security

Vercel provides free SSL by default. Additional security:

1. Enable HTTPS (done automatically)
2. Add security headers in vercel.json
3. Setup CORS if needed

## Monitoring & Maintenance

### View Logs
```bash
vercel logs
```

### Database Backups
- Supabase: Automatic daily backups
- Railway: Configure backup schedule

### Performance Monitoring
- Use Vercel Analytics
- Monitor database performance
- Check error logs regularly

## Troubleshooting

### Build Errors
```bash
npm run build
```

### Database Connection Issues
- Verify DATABASE_URL is correct
- Check database is running
- Run migrations again

### M-Pesa Integration Not Working
- Verify Daraja credentials
- Check callback URL is correct
- Test in sandbox first

## Post-Deployment Checklist

- [ ] Database migrations completed
- [ ] Admin account created
- [ ] M-Pesa configured
- [ ] SSL certificate active
- [ ] Email notifications setup
- [ ] SMS notifications (optional)
- [ ] Analytics configured
- [ ] Backup strategy in place
- [ ] DNS records updated
- [ ] Website tested on all devices
- [ ] Payment system tested
- [ ] Booking system tested
- [ ] Admin dashboard working

## Support Resources

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Prisma Docs: https://www.prisma.io/docs
- Supabase Docs: https://supabase.com/docs
- Safaricom Daraja: https://developer.safaricom.co.ke

## Security Best Practices

1. Never commit .env files
2. Use strong JWT secrets
3. Implement rate limiting
4. Validate all user input
5. Keep dependencies updated
6. Regular security audits
7. Enable 2FA for admin accounts

## Scaling

As your business grows:

1. Upgrade database plan
2. Add caching (Redis)
3. Implement CDN
4. Add load balancing
5. Setup monitoring alerts

---

For more support, contact: support@adldetailing.co.ke
