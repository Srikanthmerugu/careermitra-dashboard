// import React from 'react'

// const JobPostAllAPIs = () => {
//       const [jobPosts, setJobPosts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [rejectedPostId, setRejectedPostId] = useState(null);
//   const [remark, setRemark] = useState('');
//   const [selectedPost, setSelectedPost] = useState(null);
//   const { token } = useAuth();

//   const fetchJobPosts = async () => {
//     try {
//       setLoading(true);

//       uPATED API : https://g2u.mavenerp.in/g2uapi/public/api/job-posts?title=ICAR IARI JRF&qualifications=M.Sc&created_at=2025-08-11
// SHOW THIS SERCH FILTER GIVE ME THE SEPARATE SERCH FILTERS 
//       const response = await axios.get('https://g2u.mavenerp.in/g2uapi/public/api/job-posts', {
//         params: {
//           page: currentPage,
//           title: searchTerm,
//           qualifications: searchTerm,
//           created_at: searchTerm.match(/^\d{4}-\d{2}-\d{2}$/) ? searchTerm : undefined
//         },
//         headers: {
//           Authorization: `Bearer ${token}`
//         }
//       });
      
//       setJobPosts(response.data.data);
//       setTotalPages(response.data.last_page);
//       setLoading(false);
//     } catch (error) {
//       toast.error('Failed to fetch job posts');
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchJobPosts();
//   }, [currentPage, searchTerm]);

//   const copyToClipboard = (text) => {
//     navigator.clipboard.writeText(text);
//     toast.success('Copied to clipboard!');
//   };

//   const formatDate = (dateString) => {
//     if (!dateString || dateString.toLowerCase().includes('not specified')) {
//       return 'Not specified';
//     }
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric'
//     });
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();
//     setCurrentPage(1);
//     fetchJobPosts();
//   };

//   const handleApprove = async (postId) => {
//     try {
//       await axios.put(
//         `https://g2u.mavenerp.in/g2uapi/public/api/job-posts/${postId}/approve`,
//         {},
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       toast.success(`Job post #${postId} approved`);
//       fetchJobPosts();
//     } catch (error) {
//       toast.error('Failed to approve job post');
//     }
//   };

//   const handleReject = (postId) => {
//     setRejectedPostId(postId);
//     setRemark('');
//   };

//   const handleRejectSubmit = async (postId) => {
//     if (!remark.trim()) {
//       toast.error('Please enter a remark');
//       return;
//     }
    
//     try {
//       await axios.put(
//         `https://g2u.mavenerp.in/g2uapi/public/api/job-posts/${postId}/reject`,
//         { remark },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       toast.success(`Job post #${postId} rejected`);
//       setRejectedPostId(null);
//       fetchJobPosts();
//     } catch (error) {
//       toast.error('Failed to reject job post');
//     }
//   };

//   const handleEdit = (postId) => {
//     // Navigate to edit page or open modal
//     toast.info(`Editing job post #${postId}`);
//   };

//   const handleDelete = async (postId) => {
//     if (window.confirm('Are you sure you want to delete this job post?')) {
//       try {
//         await axios.delete(
//           `https://g2u.mavenerp.in/g2uapi/public/api/job-posts/${postId}`,
//           { headers: { Authorization: `Bearer ${token}` } }
//         );
//         toast.success(`Job post #${postId} deleted`);
//         fetchJobPosts();
//       } catch (error) {
//         toast.error('Failed to delete job post');
//       }
//     }
//   };

//   const cancelReject = () => {
//     setRejectedPostId(null);
//     setRemark('');
//   };

//   const viewPostDetails = async (postId) => {
//     try {
//       const response = await axios.get(
//         `https://g2u.mavenerp.in/g2uapi/public/api/job-posts/${postId}`,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setSelectedPost(response.data);
//     } catch (error) {
//       toast.error('Failed to fetch job post details');
//     }
//   };

//   const closeDetails = () => {
//     setSelectedPost(null);
//   };



//   Update the post job api : https://g2u.mavenerp.in/g2uapi/public/api/job-posts/129

//   {
//     "job_source_id": "48",
//     "title": "SSC Young Professionals Recruitment 2024",
//     "posted_date": "2025-08-07",
//     "application_deadline": "2025-08-20",
//     "qualifications": "Any Graduate",
//     "apply_link": "https://ssc.gov.in",
//     "age": "Maximum 35 Years",
//     "status": "2",
//     "created_at": "2025-08-08T11:31:07.000000Z",
//     "updated_at": "2025-08-11T07:14:04.000000Z",
//     "deleted_at": null
    
// }


// APPROUVAL  Post api : https://g2u.mavenerp.in/g2uapi/public/api/job-posts/129







//   return (
//     <div>JobPostAllAPIs</div>
//   )
// }

// export default JobPostAllAPIs