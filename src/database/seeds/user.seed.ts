import dataSource from '../../config/data-source';
import { User } from '../../login/entities/user.entity';
import * as bcrypt from 'bcrypt';

async function runSeed() {
  try {
    await dataSource.initialize();
    console.log('✅ Database connected');

    const userRepository = dataSource.getRepository(User);

    // Create 2 default users
    const usersData = [
      {
        email: 'admin@audit.com',
        password: 'AdminPassword123!',
      },
      {
        email: 'user@audit.com',
        password: 'UserPassword123!',
      },
    ];

    for (const userData of usersData) {
      // Check if user already exists
      const existingUser = await userRepository.findOneBy({
        email: userData.email,
      });

      if (!existingUser) {
        // Hash password before saving
        const hashedPassword = await bcrypt.hash(userData.password, 10);

        const newUser = userRepository.create({
          email: userData.email,
          password: hashedPassword,
        });

        await userRepository.save(newUser);
        console.log(`✅ Seeded user: ${userData.email}`);
      } else {
        console.log(`ℹ️ User already exists: ${userData.email}`);
      }
    }

    console.log('🎉 Seeding complete!');
  } catch (error) {
    console.error('❌ Error during seeding:', error);
  } finally {
    if (dataSource.isInitialized) {
      await dataSource.destroy();
      console.log('🔒 Database connection closed');
    }
  }
}

runSeed();
