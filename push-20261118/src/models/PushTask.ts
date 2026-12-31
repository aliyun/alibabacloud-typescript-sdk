// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class PushTaskMessage extends $dara.Model {
  /**
   * @remarks
   * 应用内透传消息的正文或自定义业务 JSON 字符串。
   * 
   * @example
   * {"orderId":"202612010001"}
   */
  body?: string;
  /**
   * @remarks
   * 应用内透传消息的标题文本。
   * 
   * @example
   * 订单状态变更
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'Body',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PushTaskNotificationAndroidOptionsAccs extends $dara.Model {
  /**
   * @remarks
   * 客户端 SDK 本地注册的自定义通知栏布局编号。
   * 
   * @example
   * 1
   */
  customStyle?: number;
  /**
   * @remarks
   * 通知到达时的设备提醒方式：VIBRATE（震动）、SOUND（铃声）、BOTH（震动加铃声）、NONE（静音）。
   * 
   * @example
   * BOTH
   */
  notifyType?: string;
  /**
   * @remarks
   * 当 OpenType 为 ACTIVITY 时拉起的客户端完整 Activity 类名。
   * 
   * @example
   * com.example.app.DetailActivity
   */
  openActivity?: string;
  /**
   * @remarks
   * 点击通知后的打开方式：APPLICATION（打开应用）、ACTIVITY（打开页面）、URL（打开链接）、NONE（无动作）。
   * 
   * @example
   * APPLICATION
   */
  openType?: string;
  /**
   * @remarks
   * 当 OpenType 为 URL 时跳转的 HTTP 或 HTTPS 网页地址。
   * 
   * @example
   * https://example.com/detail
   */
  openUrl?: string;
  /**
   * @remarks
   * Android 通知优先级，取值范围 -2 至 2。
   * 
   * @example
   * 0
   */
  priority?: number;
  /**
   * @remarks
   * 客户端通知按会话聚合分组的标识。
   * 
   * @example
   * thread_1001
   */
  threadId?: string;
  static names(): { [key: string]: string } {
    return {
      customStyle: 'CustomStyle',
      notifyType: 'NotifyType',
      openActivity: 'OpenActivity',
      openType: 'OpenType',
      openUrl: 'OpenUrl',
      priority: 'Priority',
      threadId: 'ThreadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customStyle: 'number',
      notifyType: 'string',
      openActivity: 'string',
      openType: 'string',
      openUrl: 'string',
      priority: 'number',
      threadId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PushTaskNotificationAndroidOptionsHonor extends $dara.Model {
  /**
   * @remarks
   * 荣耀通知重要度分类：0（资讯营销类）、1（服务与通讯类）。
   * 
   * @example
   * 1
   */
  importance?: number;
  static names(): { [key: string]: string } {
    return {
      importance: 'Importance',
    };
  }

  static types(): { [key: string]: any } {
    return {
      importance: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PushTaskNotificationAndroidOptionsHuawei extends $dara.Model {
  /**
   * @remarks
   * 华为通知业务形态：0（普通通知消息）、1（实况窗消息）。
   * 
   * @example
   * 0
   */
  businessType?: number;
  /**
   * @remarks
   * 华为推送特殊权益消息自分类标识，如 IM、VOIP、TRAVEL 等。
   * 
   * @example
   * IM
   */
  category?: string;
  /**
   * @remarks
   * 华为消息分类级别：0（资讯营销类）、1（服务与通讯类）。
   * 
   * @example
   * 1
   */
  importance?: number;
  /**
   * @remarks
   * 华为实况窗通知原始 JSON 字符串负载。
   * 
   * @example
   * {"event":"DELIVERY","status":1}
   */
  liveNotificationPayload?: string;
  /**
   * @remarks
   * 华为推送控制台配置的下行消息回执项目 ID。
   * 
   * @example
   * hw_receipt_01
   */
  receiptId?: string;
  /**
   * @remarks
   * 华为通道投递紧急度级别，支持 HIGH 与 NORMAL。
   * 
   * @example
   * NORMAL
   */
  urgency?: string;
  static names(): { [key: string]: string } {
    return {
      businessType: 'BusinessType',
      category: 'Category',
      importance: 'Importance',
      liveNotificationPayload: 'LiveNotificationPayload',
      receiptId: 'ReceiptId',
      urgency: 'Urgency',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessType: 'number',
      category: 'string',
      importance: 'number',
      liveNotificationPayload: 'string',
      receiptId: 'string',
      urgency: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PushTaskNotificationAndroidOptionsOppo extends $dara.Model {
  /**
   * @remarks
   * OPPO 通道消息分类标识，如 IM、ACCOUNT、ORDER、CONTENT 等。
   * 
   * @example
   * IM
   */
  category?: string;
  /**
   * @remarks
   * 移除或结束 OPPO 流体云卡片展示的数据 JSON 字符串。
   * 
   * @example
   * {"orderId":"202612010001"}
   */
  deleteIntentData?: string;
  /**
   * @remarks
   * OPPO 流体云智能服务意图配置 JSON 字符串。
   * 
   * @example
   * {"intent":"ORDER_STATUS"}
   */
  intelligentIntent?: string;
  /**
   * @remarks
   * OPPO 通知提醒方式等级：1（通知栏）、2（通知栏与锁屏）、16（横幅震动铃声强提醒）。
   * 
   * @example
   * 2
   */
  notifyLevel?: number;
  /**
   * @remarks
   * OPPO 私信模板正文变量替换 JSON 对象字符串。
   * 
   * @example
   * {"contentVar":"包裹已派送"}
   */
  privateContentParameters?: string;
  /**
   * @remarks
   * OPPO 开放平台申请通过的私信模板 ID。
   * 
   * @example
   * oppo_tpl_1001
   */
  privateMsgTemplateId?: string;
  /**
   * @remarks
   * OPPO 私信模板标题变量替换 JSON 对象字符串。
   * 
   * @example
   * {"titleVar":"提醒"}
   */
  privateTitleParameters?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      deleteIntentData: 'DeleteIntentData',
      intelligentIntent: 'IntelligentIntent',
      notifyLevel: 'NotifyLevel',
      privateContentParameters: 'PrivateContentParameters',
      privateMsgTemplateId: 'PrivateMsgTemplateId',
      privateTitleParameters: 'PrivateTitleParameters',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      deleteIntentData: 'string',
      intelligentIntent: 'string',
      notifyLevel: 'number',
      privateContentParameters: 'string',
      privateMsgTemplateId: 'string',
      privateTitleParameters: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PushTaskNotificationAndroidOptions extends $dara.Model {
  /**
   * @remarks
   * Android 自有长连通道在线下发通知时的点击行为与提醒参数。
   */
  accs?: PushTaskNotificationAndroidOptionsAccs;
  /**
   * @remarks
   * 荣耀 Push 厂商通道专属分类配置。
   */
  honor?: PushTaskNotificationAndroidOptionsHonor;
  /**
   * @remarks
   * 华为 HMS Push 厂商通道专属分类、回执与实况窗配置。
   */
  huawei?: PushTaskNotificationAndroidOptionsHuawei;
  /**
   * @remarks
   * OPPO Push 厂商通道专属分类、私信模板与流体云配置。
   */
  oppo?: PushTaskNotificationAndroidOptionsOppo;
  static names(): { [key: string]: string } {
    return {
      accs: 'Accs',
      honor: 'Honor',
      huawei: 'Huawei',
      oppo: 'Oppo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accs: PushTaskNotificationAndroidOptionsAccs,
      honor: PushTaskNotificationAndroidOptionsHonor,
      huawei: PushTaskNotificationAndroidOptionsHuawei,
      oppo: PushTaskNotificationAndroidOptionsOppo,
    };
  }

  validate() {
    if(this.accs && typeof (this.accs as any).validate === 'function') {
      (this.accs as any).validate();
    }
    if(this.honor && typeof (this.honor as any).validate === 'function') {
      (this.honor as any).validate();
    }
    if(this.huawei && typeof (this.huawei as any).validate === 'function') {
      (this.huawei as any).validate();
    }
    if(this.oppo && typeof (this.oppo as any).validate === 'function') {
      (this.oppo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PushTaskNotificationAndroid extends $dara.Model {
  /**
   * @remarks
   * 华为等厂商桌面更新应用角标时关联的应用主入口 Activity 类名。
   * 
   * @example
   * com.example.app.MainActivity
   */
  badgeActivity?: string;
  /**
   * @remarks
   * 在 Android 桌面应用图标当前角标数基础上累加的数值。
   * 
   * @example
   * 1
   */
  badgeAddNum?: number;
  /**
   * @remarks
   * 直接设置 Android 桌面应用图标角标显示的数字。
   * 
   * @example
   * 1
   */
  badgeSetNum?: number;
  /**
   * @remarks
   * Android 8.0 及以上客户端注册的 NotificationChannel ID。
   * 
   * @example
   * default_channel
   */
  channelId?: string;
  /**
   * @remarks
   * 随通知传递给 Android 客户端的自定义键值 JSON 对象字符串。
   * 
   * @example
   * {"page":"detail","id":"1001"}
   */
  extParameters?: string;
  /**
   * @remarks
   * Android 通知栏归组展示的分组标识。
   * 
   * @example
   * group_order
   */
  groupId?: string;
  /**
   * @remarks
   * Android 通知栏右侧大图标（LargeIcon）的 HTTPS 地址。
   * 
   * @example
   * https://example.com/thumb.png
   */
  imageUrl?: string;
  /**
   * @remarks
   * 当 RenderStyle 为 MULTI_LINE 时通知栏逐行展示的文本列表。
   */
  inboxContent?: string[];
  /**
   * @remarks
   * Android 客户端 res/raw 目录下预置的自定义提示音资源名。
   * 
   * @example
   * notify_sound
   */
  music?: string;
  /**
   * @remarks
   * Android 客户端通知栏消息 ID，相同 ID 的新通知会覆盖旧通知。
   * 
   * @example
   * 1001
   */
  notifyId?: number;
  /**
   * @remarks
   * 针对自有长连（Accs）及各 Android 厂商通道的高级差异化参数。
   */
  options?: PushTaskNotificationAndroidOptions;
  /**
   * @remarks
   * 当 RenderStyle 为 BIG_PICTURE 时展示的大图 HTTPS 地址。
   * 
   * @example
   * https://example.com/banner.jpg
   */
  pictureUrl?: string;
  /**
   * @remarks
   * Android 通知栏渲染样式，支持 NORMAL、BIG_TEXT、BIG_PICTURE、MULTI_LINE。
   * 
   * @example
   * NORMAL
   */
  renderStyle?: string;
  /**
   * @remarks
   * 是否将该通知标记为厂商通道测试消息。
   */
  testMessage?: boolean;
  /**
   * @remarks
   * Android 离线厂商通道点击通知时唤起的客户端 Activity 完整类名。
   * 
   * @example
   * com.example.app.PopupPushActivity
   */
  vendorChannelActivity?: string;
  static names(): { [key: string]: string } {
    return {
      badgeActivity: 'BadgeActivity',
      badgeAddNum: 'BadgeAddNum',
      badgeSetNum: 'BadgeSetNum',
      channelId: 'ChannelId',
      extParameters: 'ExtParameters',
      groupId: 'GroupId',
      imageUrl: 'ImageUrl',
      inboxContent: 'InboxContent',
      music: 'Music',
      notifyId: 'NotifyId',
      options: 'Options',
      pictureUrl: 'PictureUrl',
      renderStyle: 'RenderStyle',
      testMessage: 'TestMessage',
      vendorChannelActivity: 'VendorChannelActivity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      badgeActivity: 'string',
      badgeAddNum: 'number',
      badgeSetNum: 'number',
      channelId: 'string',
      extParameters: 'string',
      groupId: 'string',
      imageUrl: 'string',
      inboxContent: { 'type': 'array', 'itemType': 'string' },
      music: 'string',
      notifyId: 'number',
      options: PushTaskNotificationAndroidOptions,
      pictureUrl: 'string',
      renderStyle: 'string',
      testMessage: 'boolean',
      vendorChannelActivity: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.inboxContent)) {
      $dara.Model.validateArray(this.inboxContent);
    }
    if(this.options && typeof (this.options as any).validate === 'function') {
      (this.options as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PushTaskNotificationIosLiveActivity extends $dara.Model {
  /**
   * @remarks
   * 创建实时活动（start）时传入的静态属性 JSON 对象字符串。
   * 
   * @example
   * {"merchantName":"EMAS Store"}
   */
  attributes?: string;
  /**
   * @remarks
   * 客户端定义的 ActivityAttributes 结构体名称，创建实时活动（start）时使用。
   * 
   * @example
   * OrderDeliveryAttributes
   */
  attributesType?: string;
  /**
   * @remarks
   * 更新或结束实时活动时的动态状态（content-state）JSON 对象字符串。
   * 
   * @example
   * {"status":"DELIVERING","etaMinutes":15}
   */
  contentState?: string;
  /**
   * @remarks
   * 结束实时活动后从锁屏界面自动移除的 Unix 秒级时间戳。
   * 
   * @example
   * 1796198400
   */
  dismissalDate?: number;
  /**
   * @remarks
   * 实时活动生命周期事件类型，支持 start（创建）、update（更新）、end（结束）。
   * 
   * @example
   * update
   */
  event?: string;
  /**
   * @remarks
   * 标识单个实时活动实例的业务唯一 ID。
   * 
   * @example
   * la_order_1001
   */
  id?: string;
  /**
   * @remarks
   * 标记当前实时活动状态已陈旧的 Unix 秒级时间戳。
   * 
   * @example
   * 1796194800
   */
  staleDate?: number;
  static names(): { [key: string]: string } {
    return {
      attributes: 'Attributes',
      attributesType: 'AttributesType',
      contentState: 'ContentState',
      dismissalDate: 'DismissalDate',
      event: 'Event',
      id: 'Id',
      staleDate: 'StaleDate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributes: 'string',
      attributesType: 'string',
      contentState: 'string',
      dismissalDate: 'number',
      event: 'string',
      id: 'string',
      staleDate: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PushTaskNotificationIos extends $dara.Model {
  /**
   * @remarks
   * iOS 推送目标环境，支持 PRODUCT（生产环境）与 DEV（沙箱开发环境）。
   * 
   * @example
   * PRODUCT
   */
  apnsEnv?: string;
  /**
   * @remarks
   * 设置 iOS 应用图标右上角显示的固定角标数值，0 表示清除角标。
   * 
   * @example
   * 1
   */
  badge?: number;
  /**
   * @remarks
   * 是否由服务端自动对该设备的角标计数加 1。
   */
  badgeAutoIncrement?: boolean;
  /**
   * @remarks
   * 关联客户端注册的 UNNotificationCategory 标识，用于展示快捷交互按钮。
   * 
   * @example
   * ORDER_CATEGORY
   */
  category?: string;
  /**
   * @remarks
   * 对应 APNs apns-collapse-id 请求头，相同标识的新通知会替换通知栏中的旧通知。
   * 
   * @example
   * collapse_order_1001
   */
  collapseId?: string;
  /**
   * @remarks
   * 随 APNs 载荷下发给客户端的自定义键值对，格式为 JSON 对象字符串。
   * 
   * @example
   * {"route":"/order/1001"}
   */
  extParameters?: string;
  /**
   * @remarks
   * iOS 15 及以上通知中断级别，支持 passive、active、time-sensitive、critical。
   * 
   * @example
   * active
   */
  interruptionLevel?: string;
  /**
   * @remarks
   * iOS 锁屏与灵动岛实时活动（Live Activity）推送配置。
   */
  liveActivity?: PushTaskNotificationIosLiveActivity;
  /**
   * @remarks
   * iOS 通知到达时播放的提示音文件名，默认系统提示音填 default。
   * 
   * @example
   * default
   */
  music?: string;
  /**
   * @remarks
   * 是否开启 Notification Service Extension（mutable-content=1）以支持客户端富媒体处理。
   */
  mutable?: boolean;
  /**
   * @remarks
   * iOS 15 及以上通知摘要排序权重评分，取值范围 0.0 至 1.0。
   * 
   * @example
   * 0.8
   */
  relevanceScore?: number;
  /**
   * @remarks
   * 是否发送 APNs 静默后台通知（content-available=1）。
   */
  silent?: boolean;
  /**
   * @remarks
   * iOS 通知栏标题下方展示的副标题文本。
   * 
   * @example
   * 物流动态
   */
  subtitle?: string;
  /**
   * @remarks
   * iOS 通知中心按会话聚合分组展示的 thread-id。
   * 
   * @example
   * thread_chat_1001
   */
  threadId?: string;
  static names(): { [key: string]: string } {
    return {
      apnsEnv: 'ApnsEnv',
      badge: 'Badge',
      badgeAutoIncrement: 'BadgeAutoIncrement',
      category: 'Category',
      collapseId: 'CollapseId',
      extParameters: 'ExtParameters',
      interruptionLevel: 'InterruptionLevel',
      liveActivity: 'LiveActivity',
      music: 'Music',
      mutable: 'Mutable',
      relevanceScore: 'RelevanceScore',
      silent: 'Silent',
      subtitle: 'Subtitle',
      threadId: 'ThreadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apnsEnv: 'string',
      badge: 'number',
      badgeAutoIncrement: 'boolean',
      category: 'string',
      collapseId: 'string',
      extParameters: 'string',
      interruptionLevel: 'string',
      liveActivity: PushTaskNotificationIosLiveActivity,
      music: 'string',
      mutable: 'boolean',
      relevanceScore: 'number',
      silent: 'boolean',
      subtitle: 'string',
      threadId: 'string',
    };
  }

  validate() {
    if(this.liveActivity && typeof (this.liveActivity as any).validate === 'function') {
      (this.liveActivity as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PushTaskNotification extends $dara.Model {
  /**
   * @remarks
   * Android 平台通知栏展示样式、角标及各通道行为配置。
   */
  android?: PushTaskNotificationAndroid;
  /**
   * @remarks
   * 客户端系统通知栏展示的正文内容。
   * 
   * @example
   * 您有一条新的系统通知，请点击查看。
   */
  body?: string;
  /**
   * @remarks
   * iOS 平台（APNs）通知栏样式、角标、静默推送与实时活动配置。
   */
  ios?: PushTaskNotificationIos;
  /**
   * @remarks
   * 客户端系统通知栏展示的主标题。
   * 
   * @example
   * 新消息提醒
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      android: 'Android',
      body: 'Body',
      ios: 'Ios',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      android: PushTaskNotificationAndroid,
      body: 'string',
      ios: PushTaskNotificationIos,
      title: 'string',
    };
  }

  validate() {
    if(this.android && typeof (this.android as any).validate === 'function') {
      (this.android as any).validate();
    }
    if(this.ios && typeof (this.ios as any).validate === 'function') {
      (this.ios as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PushTaskOptions extends $dara.Model {
  /**
   * @remarks
   * 推送任务与离线缓存消息的绝对过期时间，支持 UTC ISO-8601 时间格式或毫秒时间戳字符串。
   * 
   * @example
   * 2026-12-04T12:00:00Z
   */
  expireTime?: string;
  /**
   * @remarks
   * 调用方自定义的业务任务批次追踪标识。
   * 
   * @example
   * promo_20261201_01
   */
  jobKey?: string;
  /**
   * @remarks
   * 可选的自定义正整数消息标识，未指定时由服务端自动生成。
   * 
   * @example
   * 500001
   */
  messageId?: number;
  /**
   * @remarks
   * 定时推送任务的计划触发时间，支持 UTC ISO-8601 时间格式或毫秒时间戳字符串。
   * 
   * @example
   * 2026-12-01T12:00:00Z
   */
  pushTime?: string;
  /**
   * @remarks
   * 当通知内容超出厂商或 APNs 字节上限时是否自动截断正文。
   */
  trim?: boolean;
  /**
   * @remarks
   * 限定允许使用的推送通道，多个通道以英文逗号分隔，如 FCM,HUAWEI,APNS,LINK。
   * 
   * @example
   * FCM,HUAWEI,LINK
   */
  useChannels?: string;
  static names(): { [key: string]: string } {
    return {
      expireTime: 'ExpireTime',
      jobKey: 'JobKey',
      messageId: 'MessageId',
      pushTime: 'PushTime',
      trim: 'Trim',
      useChannels: 'UseChannels',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expireTime: 'string',
      jobKey: 'string',
      messageId: 'number',
      pushTime: 'string',
      trim: 'boolean',
      useChannels: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PushTaskTarget extends $dara.Model {
  /**
   * @remarks
   * 目标设备的操作系统平台，支持 ANDROID、IOS、ALL。
   * 
   * @example
   * ALL
   */
  platform?: string;
  /**
   * @remarks
   * 目标维度类型，支持 DEVICE（按设备）、ACCOUNT（按账号）、TAG（按标签）、ALL（全量设备）、FILE（按上传文件，当前支持 DEVICE,<fileKey>）等。
   * 
   * @example
   * DEVICE
   */
  type?: string;
  /**
   * @remarks
   * 目标匹配值。DEVICE 或 ACCOUNT 时为英文逗号分隔标识列表；TAG 时为标签条件；FILE 时为 DEVICE,<fileKey>；ALL 时可留空。
   * 
   * @example
   * e2b19f0842094578a123456789abcdef
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      platform: 'Platform',
      type: 'Type',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      platform: 'string',
      type: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PushTask extends $dara.Model {
  /**
   * @remarks
   * 推送任务的执行方式。取值：PUSH_IMMEDIATELY（立即推送）、SCHEDULED_PUSH（定时推送）、CREATE_CONTINUOUS_PUSH（创建持续推送任务）、CONTINUOUS_PUSH（持续推送追加目标）。
   * 
   * @example
   * PUSH_IMMEDIATELY
   */
  action?: string;
  /**
   * @remarks
   * 应用内透传消息配置，送达终端后由客户端 SDK 回调应用逻辑，系统不自动弹出通知栏。
   */
  message?: PushTaskMessage;
  /**
   * @remarks
   * 系统通知栏展示文案及 iOS、Android 各平台扩展参数。
   */
  notification?: PushTaskNotification;
  /**
   * @remarks
   * 推送通道范围、定时与过期时间及批次号配置。
   */
  options?: PushTaskOptions;
  /**
   * @remarks
   * 推送目标设备或人群的筛选条件。
   */
  target?: PushTaskTarget;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      message: 'Message',
      notification: 'Notification',
      options: 'Options',
      target: 'Target',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      message: PushTaskMessage,
      notification: PushTaskNotification,
      options: PushTaskOptions,
      target: PushTaskTarget,
    };
  }

  validate() {
    if(this.message && typeof (this.message as any).validate === 'function') {
      (this.message as any).validate();
    }
    if(this.notification && typeof (this.notification as any).validate === 'function') {
      (this.notification as any).validate();
    }
    if(this.options && typeof (this.options as any).validate === 'function') {
      (this.options as any).validate();
    }
    if(this.target && typeof (this.target as any).validate === 'function') {
      (this.target as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

