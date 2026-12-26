import { getTokenByServer } from "@/lib/GetTokenServer";
import { getMyReviews } from "@/lib/actions/reviews";
import ReviewsView from "./components/ReviewsView";

const BuyerReviewsPage = async () => {
  const token = await getTokenByServer();
  const data = await getMyReviews(token);

  return <ReviewsView data={data} />;
};

export default BuyerReviewsPage;
