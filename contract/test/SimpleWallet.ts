import { expect } from 'chai';
import { ethers } from 'hardhat';
import { SimpleWallet } from '../typechain-types';

describe('SimpleWallet', function () {
  let wallet: SimpleWallet;
  let owner: any;
  let user: any;

  beforeEach(async () => {
    // Get signer accounts
    [owner, user] = await ethers.getSigners();

    // Deploy contract
    const WalletFactory = await ethers.getContractFactory('SimpleWallet');
    wallet = await WalletFactory.connect(owner).deploy();
    await wallet.waitForDeployment();
  });

  it('should set the correct owner', async () => {
    expect(await wallet.owner()).to.equal(owner.address);
  });

  it('should accept deposits and emit event', async () => {
    const tx = await user.sendTransaction({
      to: await wallet.getAddress(),
      value: ethers.parseEther('1'),
    });

    await expect(tx).to.changeEtherBalance(wallet, ethers.parseEther('1'));
  });

  it('should return correct balance', async () => {
    await user.sendTransaction({
      to: await wallet.getAddress(),
      value: ethers.parseEther('0.5'),
    });

    const balance = await wallet.getBalance();
    expect(balance).to.equal(ethers.parseEther('0.5'));
  });

  it('should allow owner to withdraw ETH', async () => {
    // Deposit 1 ETH
    await user.sendTransaction({
      to: await wallet.getAddress(),
      value: ethers.parseEther('1'),
    });

    // Withdraw 0.4 ETH to user
    await expect(
      wallet.connect(owner).withdraw(user.address, ethers.parseEther('0.4'))
    ).to.changeEtherBalance(user, ethers.parseEther('0.4'));
  });

  it('should not allow non-owner to withdraw', async () => {
    await user.sendTransaction({
      to: await wallet.getAddress(),
      value: ethers.parseEther('1'),
    });

    await expect(
      wallet.connect(user).withdraw(user.address, ethers.parseEther('0.3'))
    ).to.be.revertedWith('Not owner');
  });

  it('should revert withdraw if balance insufficient', async () => {
    await user.sendTransaction({
      to: await wallet.getAddress(),
      value: ethers.parseEther('0.2'),
    });

    await expect(
      wallet.connect(owner).withdraw(owner.address, ethers.parseEther('1'))
    ).to.be.revertedWith('Insufficient balance');
  });
});
