-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: 10.7.62.16
-- Generation Time: Oct 03, 2026 at 08:48 PM
-- Server version: 10.4.34-MariaDB-log
-- PHP Version: 8.3.32

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `sgfep_windev`
--

-- --------------------------------------------------------

--
-- Table structure for table `wilaya`
--

CREATE TABLE `wilaya` (
  `IDWilayaa` bigint(20) NOT NULL,
  `Nom` varchar(50) DEFAULT NULL,
  `NomFr` varchar(50) DEFAULT NULL,
  `Code` varchar(15) DEFAULT NULL,
  `Num` int(11) DEFAULT 0,
  `Description` text DEFAULT NULL,
  `Nomm` varchar(50) DEFAULT NULL,
  `NommFr` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `wilaya`
--

INSERT INTO `wilaya` (`IDWilayaa`, `Nom`, `NomFr`, `Code`, `Num`, `Description`, `Nomm`, `NommFr`) VALUES
(1, 'أدرار', 'Adrar', '01', 1, '', 'أدرار', '01 - Adrar'),
(2, 'شلف', 'Chlef', '02', 2, '', 'شلف', '02 - Chlef'),
(3, 'الأغواط', 'Laghouat', '03', 3, '', 'الأغواط', '03 - Laghouat'),
(4, 'أم البواقي', 'Oum El Bouaghi', '04', 4, '', 'أم البواقي', '04 - Oum El Bouaghi'),
(5, 'با تنة', 'Batna', '05', 5, '', 'با تنة', '05 - Batna'),
(6, 'بجا ية', 'Bejaia', '06', 6, '', 'بجا ية', '06 - Bejaia'),
(7, 'بسكرة', 'Biskra', '07', 7, '', 'بسكرة', '07 - Biskra'),
(8, 'بشا ر', 'Bechar', '08', 8, '', 'بشا ر', '08 - Bechar'),
(9, 'البليدة', 'Blida', '09', 9, '', 'البليدة', '09 - Blida'),
(10, 'البو ير ة', 'Bouira', '10', 10, '', 'البو ير ة', '10 - Bouira'),
(11, 'تامنغست', 'Tamanghasset', '11', 11, '', 'تامنغست', '11 - Tamanghasset'),
(12, 'تبسة', 'Tebessa', '12', 12, '', 'تبسة', '12 - Tebessa'),
(13, 'تلمسان', 'Tlemcen', '13', 13, '', 'تلمسان', '13 - Tlemcen'),
(14, 'تيارت', 'Tiaret', '14', 14, '', 'تيارت', '14 - Tiaret'),
(15, 'تيزي وزو', 'Tizi Ouzou', '15', 15, '', 'تيزي وزو', '15 - Tizi Ouzou'),
(16, 'الجزا ئر', 'Alger', '16', 16, '', 'الجزا ئر', '16 - Alger'),
(17, 'الجلفة', 'Djelfa', '17', 17, '', 'الجلفة', '17 - Djelfa'),
(18, 'جيجل', 'Jijel', '18', 18, '', 'جيجل', '18 - Jijel'),
(19, 'سطيف', 'Setif', '19', 19, '', 'سطيف', '19 - Setif'),
(20, 'سعيدة', 'Saida', '20', 20, '', 'سعيدة', '20 - Saida'),
(21, 'سكيكدة', 'Skikda', '21', 21, '', 'سكيكدة', '21 - Skikda'),
(22, 'سيدي بلعباس', 'Sidi Bel Abbes', '22', 22, '', 'سيدي بلعباس', '22 - Sidi Bel Abbes'),
(23, 'عنابة', 'Annaba', '23', 23, '', 'عنابة', '23 - Annaba'),
(24, 'قالمة', 'Guelma', '24', 24, '', 'قالمة', '24 - Guelma'),
(25, 'قسنطينة', 'Constantine', '25', 25, '', 'قسنطينة', '25 - Constantine'),
(26, 'المدية', 'Medea', '26', 26, '', 'المدية', '26 - Medea'),
(27, 'مستغانم', 'Mostaganem', '27', 27, '', 'مستغانم', '27 - Mostaganem'),
(28, 'مسيلة', 'MSila', '28', 28, '', 'مسيلة', '28 - M\'Sila'),
(29, 'معسكر', 'Mascara', '29', 29, '', 'معسكر', '29 - Mascara'),
(30, 'ورقلة', 'Ouargla', '30', 30, '', 'ورقلة', '30 - Ouargla'),
(31, 'وهران', 'Oran', '31', 31, '', 'وهران', '31 - Oran'),
(32, 'البيض', 'El Bayadh', '32', 32, '', 'البيض', '32 - El Bayadh'),
(33, 'إليزي', 'Illizi', '33', 33, '', 'إليزي', '33 - Illizi'),
(34, 'برج بوعريريج', 'Bordj Bou Arreridj', '34', 34, '', 'برج بوعريريج', '34 - Bordj Bou Arr├®ridj'),
(35, 'بومرداس', 'Boumerdes', '35', 35, '', 'بومرداس', '35 - Boumerdes'),
(36, 'الطارف', 'El Taref', '36', 36, '', 'الطارف', '36 - El Taref'),
(37, 'تيندوف', 'Tindouf', '37', 37, '', 'تيندوف', '37 - Tindouf'),
(38, 'تيسمسيلت', 'Tissemsilt', '38', 38, '', 'تيسمسيلت', '38 - Tissemsilt'),
(39, 'الوادي', 'El Oued', '39', 39, '', 'الوادي', '39 - El Oued'),
(40, 'خنشلة', 'Khenchela', '40', 40, '', 'خنشلة', '40 - Khenchela'),
(41, 'سوق أهراس', 'Souk Ahras', '41', 41, '', 'سوق أهراس', '41 - Souk Ahras'),
(42, 'تيبازة', 'Tipaza', '42', 42, '', 'تيبازة', '42 - Tipaza'),
(43, 'ميلة', 'Mila', '43', 43, '', 'ميلة', '43 - Mila'),
(44, 'عين الدفلى', 'Ain Defla', '44', 44, '', 'عين الدفلى', '44 - Ain Defla'),
(45, 'النعامة', 'Na├óma', '45', 45, '', 'النعامة', '45 - Na├óma'),
(46, 'عين تموشنت', 'Ain Temouchent', '46', 46, '', 'عين تموشنت', '46 - Ain Temouchent'),
(47, 'غرداية', 'Ghardaia', '47', 47, '', 'غرداية', '47 - Ghardaia'),
(48, 'غليزان', 'Relizane', '48', 48, '', 'غليزان', 'Relizane - 48'),
(49, 'تيميمون', 'Timimoun', '49', 49, '', 'تيميمون', 'Timimoun - 49'),
(50, 'برج باجي مختار', 'Bordj Badji Mokhtar', '50', 50, '', 'برج باجي مختار', 'Bordj Badji Mokhtar - 50'),
(51, 'أولاد جلال', 'Ouled  Djellal', '51', 51, '', 'أولاد جلال', '51 - Ouled  Djellal'),
(52, 'بني عباس', 'Beni Abbes', '52', 52, '', 'بني عباس', '52 - B├®ni Abb├¿s'),
(53, 'إن صالح', 'In Salah', '53', 53, '', 'ان صالح', '53 - In Salah'),
(54, 'إن قزام', 'In Guezzam', '54', 54, '', 'عين قزام', '54 - In Guezzam'),
(55, 'توقرت', 'Touggourt', '55', 55, '', 'توقرت', '55 - Touggourt'),
(56, 'جانت', 'Djanet', '56', 56, '', 'جانت', '56 - Djanet'),
(57, 'المغير', 'El MÔÇÖGhaier', '57', 57, '', 'المغير', '57 - El MÔÇÖGhaier'),
(58, 'المنيعة', 'El Meniaa', '58', 58, '', 'المنيعة', '58 - El Meniaa'),
(99, 'في الخارج', '├á l\'├®tranger', '99', 99, '', 'في الخارج', '99 - ├á l\'├®tranger');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `wilaya`
--
ALTER TABLE `wilaya`
  ADD PRIMARY KEY (`IDWilayaa`),
  ADD UNIQUE KEY `Code` (`Code`),
  ADD KEY `WDIDX_Wilaya_Num` (`Num`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
