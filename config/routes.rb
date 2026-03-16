Rails.application.routes.draw do
  resources :appointments do
    member do
      patch :reschedule
    end
  end
end
