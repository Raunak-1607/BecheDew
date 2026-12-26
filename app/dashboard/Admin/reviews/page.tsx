import { getTokenByServer } from "@/lib/GetTokenServer";
import { getAdminReviews } from "@/lib/actions/reviews";
import ReviewsTable from "./components/ReviewsTable";

const ReviewsPage = async () => {
  const token = await getTokenByServer();
  const reviews = await getAdminReviews(token);

  return <ReviewsTable reviews={reviews} />;
};

export default ReviewsPage;
