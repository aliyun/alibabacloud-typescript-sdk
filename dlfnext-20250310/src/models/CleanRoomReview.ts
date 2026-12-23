// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomReview extends $dara.Model {
  /**
   * @remarks
   * 审批方填写的审批意见或拒绝原因，最长 1024 个字符。
   * 
   * @example
   * SQL 聚合粒度与行数上限校验通过
   */
  comment?: string;
  /**
   * @remarks
   * 提交该审批记录的时间，Unix 毫秒时间戳。
   * 
   * @example
   * 1735693200000
   */
  createdAt?: number;
  /**
   * @remarks
   * 参与方给出的审批决定，取值：APPROVE（同意）、REJECT（拒绝）。
   * 
   * @example
   * APPROVE
   */
  decision?: string;
  /**
   * @remarks
   * 提交该审批记录的参与方别名。
   * 
   * @example
   * partner_b
   */
  reviewerAlias?: string;
  /**
   * @remarks
   * 该审批记录对应的分析修订版本号。
   * 
   * @example
   * 1
   */
  revision?: number;
  static names(): { [key: string]: string } {
    return {
      comment: 'comment',
      createdAt: 'createdAt',
      decision: 'decision',
      reviewerAlias: 'reviewerAlias',
      revision: 'revision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      createdAt: 'number',
      decision: 'string',
      reviewerAlias: 'string',
      revision: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

