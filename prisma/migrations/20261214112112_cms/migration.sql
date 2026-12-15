-- AlterTable
ALTER TABLE `mediaasset` ADD COLUMN `alt` VARCHAR(300) NOT NULL DEFAULT '',
    ADD COLUMN `originalName` VARCHAR(255) NOT NULL DEFAULT '',
    ADD COLUMN `sizeBytes` INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE `page` ADD COLUMN `bannerImage` VARCHAR(500) NOT NULL DEFAULT '',
    ADD COLUMN `publishedAt` DATETIME(3) NULL,
    ADD COLUMN `subtitle` VARCHAR(500) NOT NULL DEFAULT '';

-- CreateTable
CREATE TABLE `PageSection` (
    `id` VARCHAR(191) NOT NULL,
    `pageId` VARCHAR(191) NOT NULL,
    `revision` VARCHAR(20) NOT NULL DEFAULT 'draft',
    `layout` VARCHAR(40) NOT NULL,
    `title` VARCHAR(300) NOT NULL DEFAULT '',
    `subtitle` VARCHAR(500) NOT NULL DEFAULT '',
    `body` TEXT NOT NULL DEFAULT '',
    `backgroundColor` VARCHAR(32) NOT NULL DEFAULT '',
    `textColor` VARCHAR(32) NOT NULL DEFAULT '',
    `imageUrl` VARCHAR(500) NOT NULL DEFAULT '',
    `imageAlt` VARCHAR(300) NOT NULL DEFAULT '',
    `linkUrl` VARCHAR(500) NOT NULL DEFAULT '',
    `linkLabel` VARCHAR(200) NOT NULL DEFAULT '',
    `align` VARCHAR(20) NOT NULL DEFAULT 'left',
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `isEnabled` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `PageSection_pageId_revision_sortOrder_idx`(`pageId`, `revision`, `sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `SectionItem` (
    `id` VARCHAR(191) NOT NULL,
    `sectionId` VARCHAR(191) NOT NULL,
    `kind` VARCHAR(30) NOT NULL DEFAULT 'item',
    `title` VARCHAR(300) NOT NULL DEFAULT '',
    `subtitle` VARCHAR(500) NOT NULL DEFAULT '',
    `body` TEXT NOT NULL DEFAULT '',
    `imageUrl` VARCHAR(500) NOT NULL DEFAULT '',
    `imageAlt` VARCHAR(300) NOT NULL DEFAULT '',
    `linkUrl` VARCHAR(500) NOT NULL DEFAULT '',
    `linkLabel` VARCHAR(200) NOT NULL DEFAULT '',
    `value` VARCHAR(120) NOT NULL DEFAULT '',
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `isEnabled` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `SectionItem_sectionId_sortOrder_idx`(`sectionId`, `sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `InstitutionCategory` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(200) NOT NULL,
    `slug` VARCHAR(120) NOT NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `InstitutionCategory_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Institution` (
    `id` VARCHAR(191) NOT NULL,
    `categoryId` VARCHAR(191) NOT NULL,
    `name` VARCHAR(300) NOT NULL,
    `slug` VARCHAR(160) NOT NULL,
    `description` TEXT NOT NULL DEFAULT '',
    `address` TEXT NOT NULL DEFAULT '',
    `phone` VARCHAR(80) NOT NULL DEFAULT '',
    `email` VARCHAR(200) NOT NULL DEFAULT '',
    `websiteUrl` VARCHAR(500) NOT NULL DEFAULT '',
    `imageUrl` VARCHAR(500) NOT NULL DEFAULT '',
    `coverImage` VARCHAR(500) NOT NULL DEFAULT '',
    `venue` VARCHAR(300) NOT NULL DEFAULT '',
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Institution_slug_key`(`slug`),
    INDEX `Institution_categoryId_sortOrder_idx`(`categoryId`, `sortOrder`),
    INDEX `Institution_isActive_sortOrder_idx`(`isActive`, `sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `InstitutionImage` (
    `id` VARCHAR(191) NOT NULL,
    `institutionId` VARCHAR(191) NOT NULL,
    `url` VARCHAR(500) NOT NULL,
    `alt` VARCHAR(300) NOT NULL DEFAULT '',
    `caption` VARCHAR(300) NOT NULL DEFAULT '',
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `InstitutionImage_institutionId_sortOrder_idx`(`institutionId`, `sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Community` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(300) NOT NULL,
    `slug` VARCHAR(160) NOT NULL,
    `description` TEXT NOT NULL DEFAULT '',
    `address` TEXT NOT NULL DEFAULT '',
    `phone` VARCHAR(80) NOT NULL DEFAULT '',
    `email` VARCHAR(200) NOT NULL DEFAULT '',
    `establishedOn` VARCHAR(80) NOT NULL DEFAULT '',
    `imageUrl` VARCHAR(500) NOT NULL DEFAULT '',
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Community_slug_key`(`slug`),
    INDEX `Community_isActive_sortOrder_idx`(`isActive`, `sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `CommunityImage` (
    `id` VARCHAR(191) NOT NULL,
    `communityId` VARCHAR(191) NOT NULL,
    `url` VARCHAR(500) NOT NULL,
    `alt` VARCHAR(300) NOT NULL DEFAULT '',
    `caption` VARCHAR(300) NOT NULL DEFAULT '',
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `CommunityImage_communityId_sortOrder_idx`(`communityId`, `sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `GalleryCategory` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(200) NOT NULL,
    `slug` VARCHAR(160) NOT NULL,
    `description` TEXT NOT NULL DEFAULT '',
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `GalleryCategory_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `GalleryImage` (
    `id` VARCHAR(191) NOT NULL,
    `categoryId` VARCHAR(191) NULL,
    `title` VARCHAR(300) NOT NULL DEFAULT '',
    `description` TEXT NOT NULL DEFAULT '',
    `caption` VARCHAR(300) NOT NULL DEFAULT '',
    `alt` VARCHAR(300) NOT NULL DEFAULT '',
    `url` VARCHAR(500) NOT NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `isEnabled` BOOLEAN NOT NULL DEFAULT true,
    `showOnIndex` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `GalleryImage_categoryId_sortOrder_idx`(`categoryId`, `sortOrder`),
    INDEX `GalleryImage_showOnIndex_isEnabled_sortOrder_idx`(`showOnIndex`, `isEnabled`, `sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ContactProfile` (
    `id` VARCHAR(191) NOT NULL DEFAULT 'default',
    `pageTitle` VARCHAR(200) NOT NULL DEFAULT 'Contact US',
    `bannerImage` VARCHAR(500) NOT NULL DEFAULT '',
    `addressLabel` VARCHAR(200) NOT NULL DEFAULT 'Provincial House Address',
    `address` TEXT NOT NULL DEFAULT '',
    `contactLabel` VARCHAR(200) NOT NULL DEFAULT 'Contact Info',
    `hoursLabel` VARCHAR(200) NOT NULL DEFAULT 'Work Timer',
    `formHeading` TEXT NOT NULL DEFAULT '',
    `mapEmbedUrl` TEXT NOT NULL DEFAULT '',
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ContactPhone` (
    `id` VARCHAR(191) NOT NULL,
    `profileId` VARCHAR(191) NOT NULL,
    `label` VARCHAR(80) NOT NULL DEFAULT 'Mobile',
    `number` VARCHAR(40) NOT NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,

    INDEX `ContactPhone_profileId_sortOrder_idx`(`profileId`, `sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ContactEmail` (
    `id` VARCHAR(191) NOT NULL,
    `profileId` VARCHAR(191) NOT NULL,
    `label` VARCHAR(80) NOT NULL DEFAULT 'Mail',
    `address` VARCHAR(200) NOT NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,

    INDEX `ContactEmail_profileId_sortOrder_idx`(`profileId`, `sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ContactHour` (
    `id` VARCHAR(191) NOT NULL,
    `profileId` VARCHAR(191) NOT NULL,
    `label` VARCHAR(120) NOT NULL,
    `value` VARCHAR(120) NOT NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,

    INDEX `ContactHour_profileId_sortOrder_idx`(`profileId`, `sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ContactEnquiry` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(160) NOT NULL,
    `email` VARCHAR(200) NOT NULL,
    `phone` VARCHAR(40) NOT NULL DEFAULT '',
    `subject` VARCHAR(200) NOT NULL DEFAULT '',
    `message` TEXT NOT NULL,
    `isRead` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `ContactEnquiry_isRead_createdAt_idx`(`isRead`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `FooterProfile` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `aboutTitle` VARCHAR(200) NOT NULL DEFAULT 'About Province',
    `aboutBody` TEXT NOT NULL DEFAULT '',
    `copyright` VARCHAR(300) NOT NULL DEFAULT '',
    `phone` VARCHAR(120) NOT NULL DEFAULT '',
    `email` VARCHAR(200) NOT NULL DEFAULT '',
    `address` TEXT NOT NULL DEFAULT '',
    `facebookUrl` VARCHAR(500) NOT NULL DEFAULT '',
    `twitterUrl` VARCHAR(500) NOT NULL DEFAULT '',
    `youtubeUrl` VARCHAR(500) NOT NULL DEFAULT '',
    `instagramUrl` VARCHAR(500) NOT NULL DEFAULT '',
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `FooterLink` (
    `id` VARCHAR(191) NOT NULL,
    `footerId` INTEGER NOT NULL,
    `label` VARCHAR(120) NOT NULL,
    `href` VARCHAR(500) NOT NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,

    INDEX `FooterLink_footerId_sortOrder_idx`(`footerId`, `sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `PageSection` ADD CONSTRAINT `PageSection_pageId_fkey` FOREIGN KEY (`pageId`) REFERENCES `Page`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `SectionItem` ADD CONSTRAINT `SectionItem_sectionId_fkey` FOREIGN KEY (`sectionId`) REFERENCES `PageSection`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Institution` ADD CONSTRAINT `Institution_categoryId_fkey` FOREIGN KEY (`categoryId`) REFERENCES `InstitutionCategory`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `InstitutionImage` ADD CONSTRAINT `InstitutionImage_institutionId_fkey` FOREIGN KEY (`institutionId`) REFERENCES `Institution`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CommunityImage` ADD CONSTRAINT `CommunityImage_communityId_fkey` FOREIGN KEY (`communityId`) REFERENCES `Community`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `GalleryImage` ADD CONSTRAINT `GalleryImage_categoryId_fkey` FOREIGN KEY (`categoryId`) REFERENCES `GalleryCategory`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ContactPhone` ADD CONSTRAINT `ContactPhone_profileId_fkey` FOREIGN KEY (`profileId`) REFERENCES `ContactProfile`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ContactEmail` ADD CONSTRAINT `ContactEmail_profileId_fkey` FOREIGN KEY (`profileId`) REFERENCES `ContactProfile`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ContactHour` ADD CONSTRAINT `ContactHour_profileId_fkey` FOREIGN KEY (`profileId`) REFERENCES `ContactProfile`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `FooterLink` ADD CONSTRAINT `FooterLink_footerId_fkey` FOREIGN KEY (`footerId`) REFERENCES `FooterProfile`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
