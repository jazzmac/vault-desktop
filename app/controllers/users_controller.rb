class UsersController < ApplicationController
  before_action :authenticate_user!
  before_action :set_user, only: [:show, :edit, :update, :destroy]
  before_action :ensure_admin, except: [:show]
  before_action :ensure_own_profile_or_admin, only: [:show]

  def index
    @users = User.all.order(:email)
  end

  def show
  end

  def new
    @user = User.new
  end

  def create
    @user = User.new(user_params)
    
    if @user.save
      redirect_to @user, notice: 'User was successfully created.'
    else
      render :new, status: :unprocessable_entity
    end
  end

  def edit
  end

  def update
    if @user.update(user_params)
      redirect_to @user, notice: 'User was successfully updated.'
    else
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    if @user == current_user
      redirect_to users_path, alert: 'You cannot delete your own account.'
    else
      @user.destroy
      redirect_to users_path, notice: 'User was successfully deleted.'
    end
  end

  private

  def set_user
    @user = User.find(params[:id])
  end

  def user_params
    params.require(:user).permit(:email, :password, :password_confirmation)
  end

  def ensure_admin
    # For now, we'll assume all users are admins
    # In a real app, you'd check for an admin role
    # redirect_to root_path, alert: 'Access denied.' unless current_user.admin?
  end

  def ensure_own_profile_or_admin
    unless @user == current_user
      # For now, allow all users to view other profiles
      # In a real app, you'd restrict this to admins only
    end
  end
end
