// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BusinessCategoryBasicInfo } from "./BusinessCategoryBasicInfo";


export class RuleCountInfo extends $dara.Model {
  /**
   * @remarks
   * The review option.
   * 
   * - 1: Manual review
   * 
   * - 3: Automatic review
   */
  autoReview?: number;
  /**
   * @remarks
   * A list of basic information about business categories.
   */
  businessCategoryBasicInfoList?: BusinessCategoryBasicInfo[];
  /**
   * @remarks
   * A list of business category names.
   */
  businessCategoryNameList?: string[];
  /**
   * @remarks
   * The business scope.
   */
  businessRange?: number[];
  /**
   * @remarks
   * The number of checked sessions.
   */
  checkNumber?: number;
  /**
   * @remarks
   * The comments.
   */
  comments?: string;
  /**
   * @remarks
   * The name of the creator.
   */
  createEmpName?: string;
  /**
   * @remarks
   * The employee ID of the creator.
   */
  createEmpid?: string;
  /**
   * @remarks
   * The creation time.
   */
  createTime?: string;
  /**
   * @remarks
   * You can set this parameter to 1 to reject rule edits, or to 0 or null to allow rule edits.
   */
  deny?: number;
  /**
   * @remarks
   * Indicates if the rule is active. \`0\`: No. \`1\`: Yes.
   */
  effective?: number;
  /**
   * @remarks
   * The effective end time.
   */
  effectiveEndTime?: string;
  /**
   * @remarks
   * The effective start time.
   */
  effectiveStartTime?: string;
  /**
   * @remarks
   * The end time.
   */
  endTime?: string;
  /**
   * @remarks
   * Indicates if the rule is active for the entire lifecycle. \`0\`: No. \`1\`: Yes.
   */
  fullCycle?: number;
  /**
   * @remarks
   * The flow canvas, in JSON format.
   */
  graphFlow?: any;
  /**
   * @remarks
   * The number of hit sessions.
   */
  hitNumber?: number;
  /**
   * @remarks
   * The hit rate.
   */
  hitRate?: number;
  /**
   * @remarks
   * The hit rate of actual violations.
   */
  hitRealViolationRate?: number;
  /**
   * @remarks
   * Indicates if the rule is deleted.
   */
  isDelete?: number;
  /**
   * @remarks
   * Indicates if the rule is selected.
   */
  isSelect?: boolean;
  /**
   * @remarks
   * The scheduled task name.
   */
  jobName?: string;
  /**
   * @remarks
   * The name of the user who last updated the rule.
   */
  lastUpdateEmpName?: string;
  /**
   * @remarks
   * The employee ID of the user who last updated the rule.
   */
  lastUpdateEmpid?: string;
  /**
   * @remarks
   * The last update time.
   */
  lastUpdateTime?: string;
  /**
   * @remarks
   * The rule name.
   */
  name?: string;
  /**
   * @remarks
   * The operation mode.
   */
  operationMode?: number;
  /**
   * @remarks
   * The number of items pending review.
   */
  preReviewNumber?: number;
  /**
   * @remarks
   * The number of problems found.
   */
  problemNumber?: number;
  /**
   * @remarks
   * The quality check type.
   * 
   * - 0: Offline
   * 
   * - 1: Real-time
   */
  qualityCheckType?: number;
  /**
   * @remarks
   * The number of actual violations after review.
   */
  realViolationNumber?: number;
  /**
   * @remarks
   * The review accuracy rate.
   */
  reviewAccuracyRate?: number;
  /**
   * @remarks
   * The number of reviewed items.
   */
  reviewNumber?: number;
  /**
   * @remarks
   * The review rate.
   */
  reviewRate?: number;
  /**
   * @remarks
   * The review status name.
   */
  reviewStatusName?: string;
  /**
   * @remarks
   * The rule ID.
   */
  rid?: number;
  /**
   * @remarks
   * The scoring type. \`8\`: No score is set.
   */
  ruleScoreSingleType?: number;
  /**
   * @remarks
   * Specifies if a score is calculated.
   * 
   * - 1: No
   * 
   * - 3: Yes
   */
  ruleScoreType?: number;
  /**
   * @remarks
   * The rule origin. For example, a built-in rule or a user-created rule.
   */
  ruleType?: number;
  /**
   * @remarks
   * The sub-item ID.
   */
  scoreSubId?: number;
  /**
   * @remarks
   * The start time.
   */
  startTime?: string;
  /**
   * @remarks
   * The status of the rule.
   * 
   * - 0: Pending
   * 
   * - 1: Active
   * 
   * - 2: Expired
   */
  status?: number;
  /**
   * @remarks
   * The rule category.
   * 
   * - 10: Standard
   * 
   * - 11: Flow-based
   */
  targetType?: number;
  /**
   * @remarks
   * The rule type.
   */
  type?: number;
  /**
   * @remarks
   * The type name.
   */
  typeName?: string;
  /**
   * @remarks
   * The number of unreviewed items.
   */
  unReviewNumber?: number;
  /**
   * @remarks
   * The user group.
   */
  userGroup?: string;
  static names(): { [key: string]: string } {
    return {
      autoReview: 'AutoReview',
      businessCategoryBasicInfoList: 'BusinessCategoryBasicInfoList',
      businessCategoryNameList: 'BusinessCategoryNameList',
      businessRange: 'BusinessRange',
      checkNumber: 'CheckNumber',
      comments: 'Comments',
      createEmpName: 'CreateEmpName',
      createEmpid: 'CreateEmpid',
      createTime: 'CreateTime',
      deny: 'Deny',
      effective: 'Effective',
      effectiveEndTime: 'EffectiveEndTime',
      effectiveStartTime: 'EffectiveStartTime',
      endTime: 'EndTime',
      fullCycle: 'FullCycle',
      graphFlow: 'GraphFlow',
      hitNumber: 'HitNumber',
      hitRate: 'HitRate',
      hitRealViolationRate: 'HitRealViolationRate',
      isDelete: 'IsDelete',
      isSelect: 'IsSelect',
      jobName: 'JobName',
      lastUpdateEmpName: 'LastUpdateEmpName',
      lastUpdateEmpid: 'LastUpdateEmpid',
      lastUpdateTime: 'LastUpdateTime',
      name: 'Name',
      operationMode: 'OperationMode',
      preReviewNumber: 'PreReviewNumber',
      problemNumber: 'ProblemNumber',
      qualityCheckType: 'QualityCheckType',
      realViolationNumber: 'RealViolationNumber',
      reviewAccuracyRate: 'ReviewAccuracyRate',
      reviewNumber: 'ReviewNumber',
      reviewRate: 'ReviewRate',
      reviewStatusName: 'ReviewStatusName',
      rid: 'Rid',
      ruleScoreSingleType: 'RuleScoreSingleType',
      ruleScoreType: 'RuleScoreType',
      ruleType: 'RuleType',
      scoreSubId: 'ScoreSubId',
      startTime: 'StartTime',
      status: 'Status',
      targetType: 'TargetType',
      type: 'Type',
      typeName: 'TypeName',
      unReviewNumber: 'UnReviewNumber',
      userGroup: 'UserGroup',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoReview: 'number',
      businessCategoryBasicInfoList: { 'type': 'array', 'itemType': BusinessCategoryBasicInfo },
      businessCategoryNameList: { 'type': 'array', 'itemType': 'string' },
      businessRange: { 'type': 'array', 'itemType': 'number' },
      checkNumber: 'number',
      comments: 'string',
      createEmpName: 'string',
      createEmpid: 'string',
      createTime: 'string',
      deny: 'number',
      effective: 'number',
      effectiveEndTime: 'string',
      effectiveStartTime: 'string',
      endTime: 'string',
      fullCycle: 'number',
      graphFlow: 'any',
      hitNumber: 'number',
      hitRate: 'number',
      hitRealViolationRate: 'number',
      isDelete: 'number',
      isSelect: 'boolean',
      jobName: 'string',
      lastUpdateEmpName: 'string',
      lastUpdateEmpid: 'string',
      lastUpdateTime: 'string',
      name: 'string',
      operationMode: 'number',
      preReviewNumber: 'number',
      problemNumber: 'number',
      qualityCheckType: 'number',
      realViolationNumber: 'number',
      reviewAccuracyRate: 'number',
      reviewNumber: 'number',
      reviewRate: 'number',
      reviewStatusName: 'string',
      rid: 'number',
      ruleScoreSingleType: 'number',
      ruleScoreType: 'number',
      ruleType: 'number',
      scoreSubId: 'number',
      startTime: 'string',
      status: 'number',
      targetType: 'number',
      type: 'number',
      typeName: 'string',
      unReviewNumber: 'number',
      userGroup: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.businessCategoryBasicInfoList)) {
      $dara.Model.validateArray(this.businessCategoryBasicInfoList);
    }
    if(Array.isArray(this.businessCategoryNameList)) {
      $dara.Model.validateArray(this.businessCategoryNameList);
    }
    if(Array.isArray(this.businessRange)) {
      $dara.Model.validateArray(this.businessRange);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

