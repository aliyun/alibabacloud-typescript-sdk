// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictPolicyPreview extends $dara.Model {
  /**
   * @remarks
   * CREATE_OBS、UPDATE_OBS、KEEP_OBS、REQUIRES_REVIEW；未能确定动作时为 null。类型不可修改的已批准分支为 KEEP_OBS，并附 TYPE_IMMUTABLE_KEEP_OBS 警告。
   * 
   * **if can be null:**
   * true
   */
  action?: string;
  /**
   * @remarks
   * 真实字符串数组，完整保留期望配置的等价候选引用，绑定当前版本同一对象；未能确定时允许 null，不字符串化、不以实际保留引用替代。
   * 
   * **if can be null:**
   * true
   */
  desiredCandidateRefs?: string[];
  /**
   * @remarks
   * 可确定的期望配置来源 CMS、ARMS、OBS；用于与内容等价不写、类型约束保留 OBS 的实际结果区分，未确定时为 null。
   * 
   * **if can be null:**
   * true
   */
  desiredSource?: string;
  /**
   * @remarks
   * 使用回退时为 KEEP_LATEST；未回退为 null，不补默认值掩盖未决。
   * 
   * **if can be null:**
   * true
   */
  fallbackPolicy?: string;
  /**
   * @remarks
   * 布尔值，仅完整输入确认首选来源缺失才为 true；首选存在但矛盾、解析失败或不可写不能当作缺失回退。
   */
  fallbackUsed?: boolean;
  /**
   * @remarks
   * 当前结果中的不透明目标身份键，与原 List/Get 的对象关联；不是裸标识、物理行 ID 或授权凭据。
   */
  objectKey?: string;
  /**
   * @remarks
   * CONTACT、CONTACT_GROUP、ALERT_ROBOT、WEBHOOK；不包含排班，同标识不同类型或 custom 为独立身份。
   */
  objectType?: string;
  /**
   * @remarks
   * ISO 8601 格式，包含时区；本身份最后完整评估时间，切换策略不更新该时间。
   */
  observedAt?: string;
  /**
   * @remarks
   * 首选策略对应 CMS、ARMS 或 OBS；KEEP_LATEST 无单一首选或无法确定时为 null，不把 CMS 源枚举改为 CMS1.0。
   * 
   * **if can be null:**
   * true
   */
  preferredSource?: string;
  /**
   * @remarks
   * 安全警告码，例如 CONFIG_QUALITY、TYPE_IMMUTABLE_KEEP_OBS；无警告为 null。策略可确定保留不代表质量已解决。
   * 
   * **if can be null:**
   * true
   */
  qualityWarning?: string;
  /**
   * @remarks
   * 后端保存的安全决策码，例如 PREFERRED_SOURCE_PRESENT、PREFERRED_SOURCE_ABSENT、CONTENT_EQUAL、DIRECT_ROBOT_PREFERRED、SAME_SOURCE_DIFFERENCE、SAME_SOURCE_TIME_AMBIGUOUS、RESULT_REDETECTION_REQUIRED。不在页面复制策略算法。
   */
  reason?: string;
  /**
   * @remarks
   * 真实字符串数组，保留所有等价原点，引用必须属于当前结果同一对象候选集。无法确定时允许 null；空数组不表示删除成功，不转为 JSON 字符串。
   * 
   * **if can be null:**
   * true
   */
  retainedCandidateRefs?: string[];
  /**
   * @remarks
   * CMS、ARMS、OBS；KEEP_OBS 指向实际保持不写的 OBS。表示配置来源而非物理权威表，无法确定时为 null。
   * 
   * **if can be null:**
   * true
   */
  retainedSource?: string;
  /**
   * @remarks
   * AVAILABLE：该条决策可准确表达；UNAVAILABLE：依据缺失或候选未决，不任选第一条；NOT_ENABLED：能力未启用。AVAILABLE 不代表整户迁移或 VERIFY 通过。
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'action',
      desiredCandidateRefs: 'desiredCandidateRefs',
      desiredSource: 'desiredSource',
      fallbackPolicy: 'fallbackPolicy',
      fallbackUsed: 'fallbackUsed',
      objectKey: 'objectKey',
      objectType: 'objectType',
      observedAt: 'observedAt',
      preferredSource: 'preferredSource',
      qualityWarning: 'qualityWarning',
      reason: 'reason',
      retainedCandidateRefs: 'retainedCandidateRefs',
      retainedSource: 'retainedSource',
      state: 'state',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      desiredCandidateRefs: { 'type': 'array', 'itemType': 'string' },
      desiredSource: 'string',
      fallbackPolicy: 'string',
      fallbackUsed: 'boolean',
      objectKey: 'string',
      objectType: 'string',
      observedAt: 'string',
      preferredSource: 'string',
      qualityWarning: 'string',
      reason: 'string',
      retainedCandidateRefs: { 'type': 'array', 'itemType': 'string' },
      retainedSource: 'string',
      state: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.desiredCandidateRefs)) {
      $dara.Model.validateArray(this.desiredCandidateRefs);
    }
    if(Array.isArray(this.retainedCandidateRefs)) {
      $dara.Model.validateArray(this.retainedCandidateRefs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

