import { transactionModel } from '../models/transaction.model';
import { ledgerModel } from '../models/ledger.model.js';
import { accountModel } from '../models/account.model.js';
import { emailService } from '../services/email.service.js';

/**
 * - Create a new transaction
 * The 10-STEP TRANSFER FLOW:
 *  1. Validate request
 *  2. Validate idempotency key
 *  3. Check account status
 *  4. Derive sender balance from ledger
 *  5. Create transaction (PENDING)
 *  6. Create DEBIT ledger entry
 *  7. Create CREDIT ledger entry
 *  8. Mark transaction COMPLETED
 *  9. Commit MONGODB session
 *  10. Send email notification
 */
async function createTransaction(req, res) {
  /**
   * 1. Validate request
   */
  const { fromAccount, toAccount, amount, idempotencyKey } = req.body;

  if (!fromAccount || !toAccount || !amount || !idempotencyKey) {
    return res.status(400).json({
      message: 'FromAccount, toAccount, amount and idempotencyKey are required',
    });
  }

  const fromUserAccount = await accountModel.findOne({ _id: fromAccount });

  const toUserAccount = await accountModel.findOne({ _id: toAccount });

  if (!fromUserAccount || !toUserAccount) {
    return res
      .status(400)
      .json({ message: 'Invalid FromUserAccount or ToUserAccount' });
  }
}
