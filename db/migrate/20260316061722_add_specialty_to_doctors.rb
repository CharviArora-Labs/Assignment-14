class AddSpecialtyToDoctors < ActiveRecord::Migration[8.1]
  def change
    add_column :doctors, :specialty, :string
  end
end
