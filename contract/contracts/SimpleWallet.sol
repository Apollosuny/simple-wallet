// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract SimpleWallet {
  address public owner;

  event Deposit(address indexed sender, uint256 amount);
  event Withdraw(address indexed recipient, uint256 amount);

  constructor() {
    owner = msg.sender;
  }

  modifier onlyOwner() {
    require(msg.sender == owner, "Not owner");
    _;
  }

  receive() external payable {
    emit Deposit(msg.sender, msg.value);
  }

  function getBalance() external view returns (uint256) {
    return address(this).balance;
  }

  function withdraw(address payable _to, uint256 _amount) external onlyOwner {
    require(_amount <= address(this).balance, "Insufficient balance");
    _to.transfer(_amount);
    emit Withdraw(_to, _amount);
  }
}