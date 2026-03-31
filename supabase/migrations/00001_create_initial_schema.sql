-- Create programs table
CREATE TABLE programs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  icon text NOT NULL,
  description text NOT NULL,
  key_topics text[] NOT NULL,
  duration text NOT NULL,
  format text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create instructors table
CREATE TABLE instructors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  title text NOT NULL,
  expertise text NOT NULL,
  bio text NOT NULL,
  photo_url text NOT NULL,
  linkedin_url text,
  created_at timestamptz DEFAULT now()
);

-- Create testimonials table
CREATE TABLE testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  program text NOT NULL,
  quote text NOT NULL,
  photo_url text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create blog_posts table
CREATE TABLE blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL,
  category text NOT NULL,
  thumbnail_url text NOT NULL,
  author text NOT NULL,
  published_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create applications table
CREATE TABLE applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  program text NOT NULL,
  experience_level text NOT NULL,
  message text,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Create contacts table
CREATE TABLE contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE instructors ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Anyone can read programs" ON programs FOR SELECT USING (true);
CREATE POLICY "Anyone can read instructors" ON instructors FOR SELECT USING (true);
CREATE POLICY "Anyone can read testimonials" ON testimonials FOR SELECT USING (true);
CREATE POLICY "Anyone can read blog posts" ON blog_posts FOR SELECT USING (true);

-- Public insert policies for forms
CREATE POLICY "Anyone can submit applications" ON applications FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can submit contacts" ON contacts FOR INSERT WITH CHECK (true);

-- Insert seed data for programs
INSERT INTO programs (name, icon, description, key_topics, duration, format) VALUES
('Web Development', '💻', 'Master modern web technologies and build responsive, dynamic websites and applications.', ARRAY['HTML/CSS', 'JavaScript/TypeScript', 'React', 'Node.js', 'Database Design'], '12 weeks', 'Online & In-Person'),
('Artificial Intelligence', '🤖', 'Explore machine learning, neural networks, and AI applications that shape the future.', ARRAY['Machine Learning', 'Deep Learning', 'Neural Networks', 'Python', 'TensorFlow'], '16 weeks', 'Online'),
('Data Science', '📊', 'Learn to analyze, visualize, and extract insights from complex datasets.', ARRAY['Statistics', 'Python', 'Data Visualization', 'SQL', 'Big Data'], '14 weeks', 'Online & In-Person'),
('Cybersecurity', '🔒', 'Protect systems and networks from digital threats with cutting-edge security practices.', ARRAY['Network Security', 'Ethical Hacking', 'Cryptography', 'Risk Management', 'Compliance'], '10 weeks', 'In-Person'),
('UI/UX Design', '🎨', 'Create beautiful, user-centered digital experiences through design thinking and prototyping.', ARRAY['User Research', 'Wireframing', 'Prototyping', 'Figma', 'Design Systems'], '8 weeks', 'Online');

-- Insert seed data for instructors
INSERT INTO instructors (name, title, expertise, bio, photo_url, linkedin_url) VALUES
('Dr. Sarah Chen', 'Lead AI Instructor', 'Artificial Intelligence', 'Dr. Chen holds a PhD in Computer Science from MIT and has 15 years of experience in AI research. She has published over 50 papers and worked at leading tech companies.', 'placeholder-instructor-1.jpg', 'https://linkedin.com'),
('Marcus Rodriguez', 'Senior Web Developer', 'Web Development', 'Marcus is a full-stack developer with 10 years of industry experience. He has built applications for Fortune 500 companies and is passionate about teaching modern web technologies.', 'placeholder-instructor-2.jpg', 'https://linkedin.com'),
('Emily Watson', 'Cybersecurity Expert', 'Cybersecurity', 'Emily is a certified ethical hacker and security consultant with extensive experience protecting enterprise systems. She has helped organizations prevent millions in potential losses.', 'placeholder-instructor-3.jpg', 'https://linkedin.com'),
('David Kim', 'Data Science Lead', 'Data Science', 'David specializes in big data analytics and has led data teams at major tech companies. He brings real-world experience in turning data into actionable business insights.', 'placeholder-instructor-4.jpg', 'https://linkedin.com'),
('Lisa Anderson', 'UX Design Director', 'UI/UX Design', 'Lisa has over 12 years of experience designing award-winning digital products. She has worked with startups and established brands to create exceptional user experiences.', 'placeholder-instructor-5.jpg', 'https://linkedin.com');

-- Insert seed data for testimonials
INSERT INTO testimonials (student_name, program, quote, photo_url) VALUES
('Alex Thompson', 'Web Development', 'TechNova transformed my career! The instructors are world-class and the curriculum is incredibly practical. I landed my dream job within 2 months of graduating.', 'placeholder-testimonial-1.jpg'),
('Priya Patel', 'Artificial Intelligence', 'The AI program exceeded all my expectations. The hands-on projects and mentorship helped me transition from a different field into machine learning engineering.', 'placeholder-testimonial-2.jpg'),
('James Wilson', 'Cybersecurity', 'Best investment I ever made in my education. The cybersecurity program is comprehensive and taught by industry experts. I feel confident protecting systems now.', 'placeholder-testimonial-3.jpg'),
('Maria Garcia', 'Data Science', 'The data science curriculum is cutting-edge and relevant. I learned skills that I use every day in my current role as a data analyst at a Fortune 500 company.', 'placeholder-testimonial-4.jpg'),
('Ryan Lee', 'UI/UX Design', 'TechNova helped me discover my passion for design. The portfolio I built during the program was instrumental in landing multiple job offers.', 'placeholder-testimonial-5.jpg');

-- Insert seed data for blog posts
INSERT INTO blog_posts (title, slug, excerpt, content, category, thumbnail_url, author) VALUES
('The Future of Artificial Intelligence in 2026', 'future-of-ai-2026', 'Explore the latest trends and breakthroughs in AI technology that are reshaping industries worldwide.', 'Artificial Intelligence continues to evolve at an unprecedented pace. In 2026, we are seeing remarkable advances in natural language processing, computer vision, and autonomous systems. This article explores the key trends shaping the AI landscape, from generative AI to ethical considerations in machine learning. We discuss how businesses are leveraging AI to drive innovation, improve efficiency, and create new opportunities. The future of AI is not just about technology—it is about how we harness these tools to solve real-world problems and improve lives. Join us as we delve into the exciting possibilities that lie ahead in the world of artificial intelligence.', 'AI', 'placeholder-blog-1.jpg', 'Dr. Sarah Chen'),
('Web Development Best Practices for Modern Applications', 'web-dev-best-practices', 'Learn essential techniques and patterns for building scalable, maintainable web applications.', 'Modern web development requires a solid understanding of best practices to create applications that are fast, secure, and maintainable. In this comprehensive guide, we cover everything from component architecture to performance optimization. We explore the importance of code organization, testing strategies, and deployment workflows. Whether you are building a small project or a large-scale application, these principles will help you write better code and deliver exceptional user experiences. We also discuss the latest frameworks and tools that are transforming the web development landscape, including React, TypeScript, and modern build tools. By following these best practices, you will be well-equipped to tackle any web development challenge.', 'Web Dev', 'placeholder-blog-2.jpg', 'Marcus Rodriguez'),
('Cybersecurity Threats Every Organization Should Know', 'cybersecurity-threats-2026', 'Stay informed about the latest security threats and how to protect your organization from cyber attacks.', 'Cybersecurity has never been more critical. As organizations become increasingly digital, the threat landscape continues to evolve. This article examines the most pressing cybersecurity threats facing businesses today, from ransomware attacks to social engineering schemes. We provide practical advice on how to build a robust security posture, implement effective policies, and train employees to recognize potential threats. Understanding these risks is the first step in protecting your organization from costly breaches. We also explore emerging technologies like zero-trust architecture and AI-powered threat detection that are helping organizations stay one step ahead of cybercriminals. Stay informed and stay secure.', 'Cybersecurity', 'placeholder-blog-3.jpg', 'Emily Watson'),
('Data Science: Turning Data into Actionable Insights', 'data-science-insights', 'Discover how data science is helping businesses make smarter decisions and drive growth.', 'Data is the new oil, but raw data alone is not enough. Data science is the discipline of extracting meaningful insights from complex datasets to drive business decisions. In this article, we explore the data science workflow, from data collection and cleaning to analysis and visualization. We discuss popular tools and techniques, including Python, R, and machine learning algorithms. Real-world case studies demonstrate how companies are using data science to optimize operations, understand customer behavior, and predict future trends. Whether you are a beginner or an experienced analyst, this guide will help you understand the power of data science and how to apply it effectively in your organization.', 'Data Science', 'placeholder-blog-4.jpg', 'David Kim'),
('UI/UX Design Principles for Creating Delightful Experiences', 'ux-design-principles', 'Master the fundamentals of user-centered design to create products that users love.', 'Great design is invisible. The best user experiences are intuitive, seamless, and delightful. In this article, we explore the core principles of UI/UX design, from user research and wireframing to prototyping and testing. We discuss the importance of empathy in design and how to create products that truly meet user needs. Learn about design systems, accessibility, and the latest trends in digital design. We also share practical tips for collaborating with developers and stakeholders to bring your designs to life. Whether you are designing a mobile app, website, or software product, these principles will help you create experiences that users love and remember.', 'General Tech', 'placeholder-blog-5.jpg', 'Lisa Anderson'),
('Getting Started with Machine Learning: A Beginner Guide', 'machine-learning-beginners', 'A comprehensive introduction to machine learning concepts and practical applications.', 'Machine learning is transforming industries and creating new possibilities. But where do you start? This beginner-friendly guide breaks down complex concepts into easy-to-understand explanations. We cover supervised and unsupervised learning, common algorithms, and practical applications. You will learn about training models, evaluating performance, and avoiding common pitfalls. We also provide resources and project ideas to help you practice your skills. Whether you want to build recommendation systems, image classifiers, or predictive models, this guide will give you the foundation you need to succeed in machine learning. The journey may seem daunting, but with the right approach and resources, anyone can learn machine learning.', 'AI', 'placeholder-blog-6.jpg', 'Dr. Sarah Chen');