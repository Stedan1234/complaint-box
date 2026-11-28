import { complaints } from '@/app/lib/placeholder-complaints';

export default function Home() {
  return (
    <div>
      <h1>Complaints</h1>
      <ul>
        {complaints.map((complaint) => (
          <li key={complaint.id}>
            <h2>{complaint.title}</h2>
            <p>{complaint.description}</p>
            <p>Category: {complaint.category}</p>
            <p>Department: {complaint.department}</p>
            <p>Status: {complaint.status}</p>
            <p>Created At: {complaint.createdAt}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
