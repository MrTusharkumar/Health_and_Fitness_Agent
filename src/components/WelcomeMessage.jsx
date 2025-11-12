const WelcomeMessage = ({ avatarUrl }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-4">
      <img
        src={avatarUrl}
        alt="Health & Fitness"
        className="w-30 h-30 rounded-full object-cover mb-6"
        onError={() => console.log('Avatar image failed to load in empty state')}
      />
      <h1 className="text-3xl font-semibold text-gray-900 mb-8">Hi there! How can I help you with your health and fitness goals today?</h1>
    </div>
  );
};

export default WelcomeMessage;