// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendRcsMessageRequestContentMediaContentInfo extends $dara.Model {
  /**
   * @example
   * https://example.com/media/appointment.jpg
   */
  fileUrl?: string;
  /**
   * @example
   * https://example.com/media/appointment-thumb.jpg
   */
  thumbnailUrl?: string;
  static names(): { [key: string]: string } {
    return {
      fileUrl: 'FileUrl',
      thumbnailUrl: 'ThumbnailUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileUrl: 'string',
      thumbnailUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentMedia extends $dara.Model {
  contentInfo?: SendRcsMessageRequestContentMediaContentInfo;
  height?: string;
  static names(): { [key: string]: string } {
    return {
      contentInfo: 'ContentInfo',
      height: 'Height',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentInfo: SendRcsMessageRequestContentMediaContentInfo,
      height: 'string',
    };
  }

  validate() {
    if(this.contentInfo && typeof (this.contentInfo as any).validate === 'function') {
      (this.contentInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardCarouselCardCardContentsMediaContentInfo extends $dara.Model {
  /**
   * @example
   * https://example.com/media/appointment.jpg
   */
  fileUrl?: string;
  /**
   * @example
   * https://example.com/media/appointment-thumb.jpg
   */
  thumbnailUrl?: string;
  static names(): { [key: string]: string } {
    return {
      fileUrl: 'FileUrl',
      thumbnailUrl: 'ThumbnailUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileUrl: 'string',
      thumbnailUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardCarouselCardCardContentsMedia extends $dara.Model {
  contentInfo?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsMediaContentInfo;
  /**
   * @example
   * MEDIUM
   */
  height?: string;
  static names(): { [key: string]: string } {
    return {
      contentInfo: 'ContentInfo',
      height: 'Height',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentInfo: SendRcsMessageRequestContentRichCardCarouselCardCardContentsMediaContentInfo,
      height: 'string',
    };
  }

  validate() {
    if(this.contentInfo && typeof (this.contentInfo as any).validate === 'function') {
      (this.contentInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionCreateCalendarEventAction extends $dara.Model {
  /**
   * @example
   * 请提前十分钟到店。
   */
  description?: string;
  /**
   * @example
   * 1796094000000
   */
  endTime?: number;
  /**
   * @example
   * 1796090400000
   */
  startTime?: number;
  /**
   * @example
   * 到店预约
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      endTime: 'EndTime',
      startTime: 'StartTime',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      endTime: 'number',
      startTime: 'number',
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

export class SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionDialAction extends $dara.Model {
  /**
   * @example
   * +12025550124
   */
  phoneNumber?: string;
  static names(): { [key: string]: string } {
    return {
      phoneNumber: 'PhoneNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      phoneNumber: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionOpenUrlAction extends $dara.Model {
  /**
   * @example
   * WEBVIEW
   */
  application?: string;
  /**
   * @example
   * 预约详情
   */
  description?: string;
  /**
   * @example
   * https://example.com/appointments/APPT-001
   */
  url?: string;
  /**
   * @example
   * HALF
   */
  webviewViewMode?: string;
  static names(): { [key: string]: string } {
    return {
      application: 'Application',
      description: 'Description',
      url: 'Url',
      webviewViewMode: 'WebviewViewMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      application: 'string',
      description: 'string',
      url: 'string',
      webviewViewMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionViewLocationActionLatLong extends $dara.Model {
  /**
   * @example
   * 1.2868
   */
  latitude?: number;
  /**
   * @example
   * 103.8545
   */
  longitude?: number;
  static names(): { [key: string]: string } {
    return {
      latitude: 'Latitude',
      longitude: 'Longitude',
    };
  }

  static types(): { [key: string]: any } {
    return {
      latitude: 'number',
      longitude: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionViewLocationAction extends $dara.Model {
  /**
   * @example
   * 示例门店
   */
  label?: string;
  latLong?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionViewLocationActionLatLong;
  /**
   * @example
   * Marina Bay, Singapore
   */
  query?: string;
  static names(): { [key: string]: string } {
    return {
      label: 'Label',
      latLong: 'LatLong',
      query: 'Query',
    };
  }

  static types(): { [key: string]: any } {
    return {
      label: 'string',
      latLong: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionViewLocationActionLatLong,
      query: 'string',
    };
  }

  validate() {
    if(this.latLong && typeof (this.latLong as any).validate === 'function') {
      (this.latLong as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsAction extends $dara.Model {
  createCalendarEventAction?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionCreateCalendarEventAction;
  dialAction?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionDialAction;
  /**
   * @example
   * https://example.com/appointments/APPT-001
   */
  fallbackUrl?: string;
  openUrlAction?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionOpenUrlAction;
  /**
   * @example
   * dmlldw==
   */
  postbackData?: string;
  shareLocationAction?: { [key: string]: any };
  /**
   * @example
   * 查看预约
   */
  text?: string;
  viewLocationAction?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionViewLocationAction;
  static names(): { [key: string]: string } {
    return {
      createCalendarEventAction: 'CreateCalendarEventAction',
      dialAction: 'DialAction',
      fallbackUrl: 'FallbackUrl',
      openUrlAction: 'OpenUrlAction',
      postbackData: 'PostbackData',
      shareLocationAction: 'ShareLocationAction',
      text: 'Text',
      viewLocationAction: 'ViewLocationAction',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createCalendarEventAction: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionCreateCalendarEventAction,
      dialAction: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionDialAction,
      fallbackUrl: 'string',
      openUrlAction: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionOpenUrlAction,
      postbackData: 'string',
      shareLocationAction: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      text: 'string',
      viewLocationAction: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionViewLocationAction,
    };
  }

  validate() {
    if(this.createCalendarEventAction && typeof (this.createCalendarEventAction as any).validate === 'function') {
      (this.createCalendarEventAction as any).validate();
    }
    if(this.dialAction && typeof (this.dialAction as any).validate === 'function') {
      (this.dialAction as any).validate();
    }
    if(this.openUrlAction && typeof (this.openUrlAction as any).validate === 'function') {
      (this.openUrlAction as any).validate();
    }
    if(this.shareLocationAction) {
      $dara.Model.validateMap(this.shareLocationAction);
    }
    if(this.viewLocationAction && typeof (this.viewLocationAction as any).validate === 'function') {
      (this.viewLocationAction as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsReply extends $dara.Model {
  /**
   * @example
   * Y29uZmlybQ==
   */
  postbackData?: string;
  /**
   * @example
   * 确认到店
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      postbackData: 'PostbackData',
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      postbackData: 'string',
      text: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestions extends $dara.Model {
  action?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsAction;
  reply?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsReply;
  suggestionDisplay?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      reply: 'Reply',
      suggestionDisplay: 'SuggestionDisplay',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsAction,
      reply: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsReply,
      suggestionDisplay: 'string',
    };
  }

  validate() {
    if(this.action && typeof (this.action as any).validate === 'function') {
      (this.action as any).validate();
    }
    if(this.reply && typeof (this.reply as any).validate === 'function') {
      (this.reply as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardCarouselCardCardContents extends $dara.Model {
  /**
   * @example
   * 请提前十分钟到店。
   */
  description?: string;
  media?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsMedia;
  suggestions?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestions[];
  /**
   * @example
   * 预约提醒
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      media: 'Media',
      suggestions: 'Suggestions',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      media: SendRcsMessageRequestContentRichCardCarouselCardCardContentsMedia,
      suggestions: { 'type': 'array', 'itemType': SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestions },
      title: 'string',
    };
  }

  validate() {
    if(this.media && typeof (this.media as any).validate === 'function') {
      (this.media as any).validate();
    }
    if(Array.isArray(this.suggestions)) {
      $dara.Model.validateArray(this.suggestions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardCarouselCard extends $dara.Model {
  cardContents?: SendRcsMessageRequestContentRichCardCarouselCardCardContents[];
  /**
   * @example
   * MEDIUM
   */
  cardWidth?: string;
  static names(): { [key: string]: string } {
    return {
      cardContents: 'CardContents',
      cardWidth: 'CardWidth',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cardContents: { 'type': 'array', 'itemType': SendRcsMessageRequestContentRichCardCarouselCardCardContents },
      cardWidth: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.cardContents)) {
      $dara.Model.validateArray(this.cardContents);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardStandaloneCardCardContentMediaContentInfo extends $dara.Model {
  /**
   * @example
   * https://example.com/media/appointment.jpg
   */
  fileUrl?: string;
  /**
   * @example
   * https://example.com/media/appointment-thumb.jpg
   */
  thumbnailUrl?: string;
  static names(): { [key: string]: string } {
    return {
      fileUrl: 'FileUrl',
      thumbnailUrl: 'ThumbnailUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileUrl: 'string',
      thumbnailUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardStandaloneCardCardContentMedia extends $dara.Model {
  contentInfo?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentMediaContentInfo;
  /**
   * @example
   * MEDIUM
   */
  height?: string;
  static names(): { [key: string]: string } {
    return {
      contentInfo: 'ContentInfo',
      height: 'Height',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentInfo: SendRcsMessageRequestContentRichCardStandaloneCardCardContentMediaContentInfo,
      height: 'string',
    };
  }

  validate() {
    if(this.contentInfo && typeof (this.contentInfo as any).validate === 'function') {
      (this.contentInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionCreateCalendarEventAction extends $dara.Model {
  /**
   * @example
   * 请提前十分钟到店。
   */
  description?: string;
  /**
   * @example
   * 1796094000000
   */
  endTime?: number;
  /**
   * @example
   * 1796090400000
   */
  startTime?: number;
  /**
   * @example
   * 到店预约
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      endTime: 'EndTime',
      startTime: 'StartTime',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      endTime: 'number',
      startTime: 'number',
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

export class SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionDialAction extends $dara.Model {
  /**
   * @example
   * +12025550124
   */
  phoneNumber?: string;
  static names(): { [key: string]: string } {
    return {
      phoneNumber: 'PhoneNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      phoneNumber: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionOpenUrlAction extends $dara.Model {
  /**
   * @example
   * WEBVIEW
   */
  application?: string;
  /**
   * @example
   * 预约详情
   */
  description?: string;
  /**
   * @example
   * https://example.com/appointments/APPT-001
   */
  url?: string;
  /**
   * @example
   * HALF
   */
  webviewViewMode?: string;
  static names(): { [key: string]: string } {
    return {
      application: 'Application',
      description: 'Description',
      url: 'Url',
      webviewViewMode: 'WebviewViewMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      application: 'string',
      description: 'string',
      url: 'string',
      webviewViewMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionViewLocationActionLatLong extends $dara.Model {
  /**
   * @example
   * 1.2868
   */
  latitude?: number;
  /**
   * @example
   * 103.8545
   */
  longitude?: number;
  static names(): { [key: string]: string } {
    return {
      latitude: 'Latitude',
      longitude: 'Longitude',
    };
  }

  static types(): { [key: string]: any } {
    return {
      latitude: 'number',
      longitude: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionViewLocationAction extends $dara.Model {
  /**
   * @example
   * 示例门店
   */
  label?: string;
  latLong?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionViewLocationActionLatLong;
  /**
   * @example
   * Marina Bay, Singapore
   */
  query?: string;
  static names(): { [key: string]: string } {
    return {
      label: 'Label',
      latLong: 'LatLong',
      query: 'Query',
    };
  }

  static types(): { [key: string]: any } {
    return {
      label: 'string',
      latLong: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionViewLocationActionLatLong,
      query: 'string',
    };
  }

  validate() {
    if(this.latLong && typeof (this.latLong as any).validate === 'function') {
      (this.latLong as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsAction extends $dara.Model {
  createCalendarEventAction?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionCreateCalendarEventAction;
  dialAction?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionDialAction;
  /**
   * @example
   * https://example.com/appointments/APPT-001
   */
  fallbackUrl?: string;
  openUrlAction?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionOpenUrlAction;
  /**
   * @example
   * dmlldw==
   */
  postbackData?: string;
  shareLocationAction?: { [key: string]: any };
  /**
   * @example
   * 查看预约
   */
  text?: string;
  viewLocationAction?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionViewLocationAction;
  static names(): { [key: string]: string } {
    return {
      createCalendarEventAction: 'CreateCalendarEventAction',
      dialAction: 'DialAction',
      fallbackUrl: 'FallbackUrl',
      openUrlAction: 'OpenUrlAction',
      postbackData: 'PostbackData',
      shareLocationAction: 'ShareLocationAction',
      text: 'Text',
      viewLocationAction: 'ViewLocationAction',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createCalendarEventAction: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionCreateCalendarEventAction,
      dialAction: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionDialAction,
      fallbackUrl: 'string',
      openUrlAction: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionOpenUrlAction,
      postbackData: 'string',
      shareLocationAction: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      text: 'string',
      viewLocationAction: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionViewLocationAction,
    };
  }

  validate() {
    if(this.createCalendarEventAction && typeof (this.createCalendarEventAction as any).validate === 'function') {
      (this.createCalendarEventAction as any).validate();
    }
    if(this.dialAction && typeof (this.dialAction as any).validate === 'function') {
      (this.dialAction as any).validate();
    }
    if(this.openUrlAction && typeof (this.openUrlAction as any).validate === 'function') {
      (this.openUrlAction as any).validate();
    }
    if(this.shareLocationAction) {
      $dara.Model.validateMap(this.shareLocationAction);
    }
    if(this.viewLocationAction && typeof (this.viewLocationAction as any).validate === 'function') {
      (this.viewLocationAction as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsReply extends $dara.Model {
  /**
   * @example
   * Y29uZmlybQ==
   */
  postbackData?: string;
  /**
   * @example
   * 确认到店
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      postbackData: 'PostbackData',
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      postbackData: 'string',
      text: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestions extends $dara.Model {
  action?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsAction;
  reply?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsReply;
  suggestionDisplay?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      reply: 'Reply',
      suggestionDisplay: 'SuggestionDisplay',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsAction,
      reply: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsReply,
      suggestionDisplay: 'string',
    };
  }

  validate() {
    if(this.action && typeof (this.action as any).validate === 'function') {
      (this.action as any).validate();
    }
    if(this.reply && typeof (this.reply as any).validate === 'function') {
      (this.reply as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardStandaloneCardCardContent extends $dara.Model {
  /**
   * @example
   * 请提前十分钟到店。
   */
  description?: string;
  media?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentMedia;
  suggestions?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestions[];
  /**
   * @example
   * 预约提醒
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      media: 'Media',
      suggestions: 'Suggestions',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      media: SendRcsMessageRequestContentRichCardStandaloneCardCardContentMedia,
      suggestions: { 'type': 'array', 'itemType': SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestions },
      title: 'string',
    };
  }

  validate() {
    if(this.media && typeof (this.media as any).validate === 'function') {
      (this.media as any).validate();
    }
    if(Array.isArray(this.suggestions)) {
      $dara.Model.validateArray(this.suggestions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCardStandaloneCard extends $dara.Model {
  cardContent?: SendRcsMessageRequestContentRichCardStandaloneCardCardContent;
  /**
   * @example
   * HORIZONTAL
   */
  cardOrientation?: string;
  /**
   * @example
   * LEFT
   */
  thumbnailImageAlignment?: string;
  static names(): { [key: string]: string } {
    return {
      cardContent: 'CardContent',
      cardOrientation: 'CardOrientation',
      thumbnailImageAlignment: 'ThumbnailImageAlignment',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cardContent: SendRcsMessageRequestContentRichCardStandaloneCardCardContent,
      cardOrientation: 'string',
      thumbnailImageAlignment: 'string',
    };
  }

  validate() {
    if(this.cardContent && typeof (this.cardContent as any).validate === 'function') {
      (this.cardContent as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentRichCard extends $dara.Model {
  carouselCard?: SendRcsMessageRequestContentRichCardCarouselCard;
  standaloneCard?: SendRcsMessageRequestContentRichCardStandaloneCard;
  static names(): { [key: string]: string } {
    return {
      carouselCard: 'CarouselCard',
      standaloneCard: 'StandaloneCard',
    };
  }

  static types(): { [key: string]: any } {
    return {
      carouselCard: SendRcsMessageRequestContentRichCardCarouselCard,
      standaloneCard: SendRcsMessageRequestContentRichCardStandaloneCard,
    };
  }

  validate() {
    if(this.carouselCard && typeof (this.carouselCard as any).validate === 'function') {
      (this.carouselCard as any).validate();
    }
    if(this.standaloneCard && typeof (this.standaloneCard as any).validate === 'function') {
      (this.standaloneCard as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentSuggestionsActionCreateCalendarEventAction extends $dara.Model {
  /**
   * @example
   * 请提前十分钟到店。
   */
  description?: string;
  /**
   * @example
   * 1796094000000
   */
  endTime?: number;
  /**
   * @example
   * 1796090400000
   */
  startTime?: number;
  /**
   * @example
   * 到店预约
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      endTime: 'EndTime',
      startTime: 'StartTime',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      endTime: 'number',
      startTime: 'number',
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

export class SendRcsMessageRequestContentSuggestionsActionDialAction extends $dara.Model {
  /**
   * @example
   * +12025550124
   */
  phoneNumber?: string;
  static names(): { [key: string]: string } {
    return {
      phoneNumber: 'PhoneNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      phoneNumber: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentSuggestionsActionOpenUrlAction extends $dara.Model {
  /**
   * @example
   * WEBVIEW
   */
  application?: string;
  /**
   * @example
   * 预约详情
   */
  description?: string;
  /**
   * @example
   * https://example.com/appointments/APPT-001
   */
  url?: string;
  /**
   * @example
   * HALF
   */
  webviewViewMode?: string;
  static names(): { [key: string]: string } {
    return {
      application: 'Application',
      description: 'Description',
      url: 'Url',
      webviewViewMode: 'WebviewViewMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      application: 'string',
      description: 'string',
      url: 'string',
      webviewViewMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentSuggestionsActionViewLocationActionLatLong extends $dara.Model {
  /**
   * @example
   * 1.2868
   */
  latitude?: number;
  /**
   * @example
   * 103.8545
   */
  longitude?: number;
  static names(): { [key: string]: string } {
    return {
      latitude: 'Latitude',
      longitude: 'Longitude',
    };
  }

  static types(): { [key: string]: any } {
    return {
      latitude: 'number',
      longitude: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentSuggestionsActionViewLocationAction extends $dara.Model {
  /**
   * @example
   * 示例门店
   */
  label?: string;
  latLong?: SendRcsMessageRequestContentSuggestionsActionViewLocationActionLatLong;
  /**
   * @example
   * Marina Bay, Singapore
   */
  query?: string;
  static names(): { [key: string]: string } {
    return {
      label: 'Label',
      latLong: 'LatLong',
      query: 'Query',
    };
  }

  static types(): { [key: string]: any } {
    return {
      label: 'string',
      latLong: SendRcsMessageRequestContentSuggestionsActionViewLocationActionLatLong,
      query: 'string',
    };
  }

  validate() {
    if(this.latLong && typeof (this.latLong as any).validate === 'function') {
      (this.latLong as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentSuggestionsAction extends $dara.Model {
  createCalendarEventAction?: SendRcsMessageRequestContentSuggestionsActionCreateCalendarEventAction;
  dialAction?: SendRcsMessageRequestContentSuggestionsActionDialAction;
  /**
   * @example
   * https://example.com/appointments/APPT-001
   */
  fallbackUrl?: string;
  openUrlAction?: SendRcsMessageRequestContentSuggestionsActionOpenUrlAction;
  /**
   * @example
   * dmlldw==
   */
  postbackData?: string;
  shareLocationAction?: { [key: string]: any };
  /**
   * @example
   * 查看预约
   */
  text?: string;
  viewLocationAction?: SendRcsMessageRequestContentSuggestionsActionViewLocationAction;
  static names(): { [key: string]: string } {
    return {
      createCalendarEventAction: 'CreateCalendarEventAction',
      dialAction: 'DialAction',
      fallbackUrl: 'FallbackUrl',
      openUrlAction: 'OpenUrlAction',
      postbackData: 'PostbackData',
      shareLocationAction: 'ShareLocationAction',
      text: 'Text',
      viewLocationAction: 'ViewLocationAction',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createCalendarEventAction: SendRcsMessageRequestContentSuggestionsActionCreateCalendarEventAction,
      dialAction: SendRcsMessageRequestContentSuggestionsActionDialAction,
      fallbackUrl: 'string',
      openUrlAction: SendRcsMessageRequestContentSuggestionsActionOpenUrlAction,
      postbackData: 'string',
      shareLocationAction: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      text: 'string',
      viewLocationAction: SendRcsMessageRequestContentSuggestionsActionViewLocationAction,
    };
  }

  validate() {
    if(this.createCalendarEventAction && typeof (this.createCalendarEventAction as any).validate === 'function') {
      (this.createCalendarEventAction as any).validate();
    }
    if(this.dialAction && typeof (this.dialAction as any).validate === 'function') {
      (this.dialAction as any).validate();
    }
    if(this.openUrlAction && typeof (this.openUrlAction as any).validate === 'function') {
      (this.openUrlAction as any).validate();
    }
    if(this.shareLocationAction) {
      $dara.Model.validateMap(this.shareLocationAction);
    }
    if(this.viewLocationAction && typeof (this.viewLocationAction as any).validate === 'function') {
      (this.viewLocationAction as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentSuggestionsReply extends $dara.Model {
  /**
   * @example
   * Y29uZmlybQ==
   */
  postbackData?: string;
  /**
   * @example
   * 确认到店
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      postbackData: 'PostbackData',
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      postbackData: 'string',
      text: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContentSuggestions extends $dara.Model {
  action?: SendRcsMessageRequestContentSuggestionsAction;
  reply?: SendRcsMessageRequestContentSuggestionsReply;
  /**
   * @example
   * PERSISTENT
   */
  suggestionDisplay?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      reply: 'Reply',
      suggestionDisplay: 'SuggestionDisplay',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: SendRcsMessageRequestContentSuggestionsAction,
      reply: SendRcsMessageRequestContentSuggestionsReply,
      suggestionDisplay: 'string',
    };
  }

  validate() {
    if(this.action && typeof (this.action as any).validate === 'function') {
      (this.action as any).validate();
    }
    if(this.reply && typeof (this.reply as any).validate === 'function') {
      (this.reply as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequestContent extends $dara.Model {
  media?: SendRcsMessageRequestContentMedia;
  richCard?: SendRcsMessageRequestContentRichCard;
  suggestions?: SendRcsMessageRequestContentSuggestions[];
  /**
   * @example
   * 您的预约时间为明天上午10点，请确认是否到店。
   */
  text?: string;
  /**
   * @example
   * TEXT
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      media: 'Media',
      richCard: 'RichCard',
      suggestions: 'Suggestions',
      text: 'Text',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      media: SendRcsMessageRequestContentMedia,
      richCard: SendRcsMessageRequestContentRichCard,
      suggestions: { 'type': 'array', 'itemType': SendRcsMessageRequestContentSuggestions },
      text: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.media && typeof (this.media as any).validate === 'function') {
      (this.media as any).validate();
    }
    if(this.richCard && typeof (this.richCard as any).validate === 'function') {
      (this.richCard as any).validate();
    }
    if(Array.isArray(this.suggestions)) {
      $dara.Model.validateArray(this.suggestions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendRcsMessageRequest extends $dara.Model {
  /**
   * @example
   * demo-agent
   */
  agentId?: string;
  content?: SendRcsMessageRequestContent;
  /**
   * @example
   * APPT-001
   */
  extra?: string;
  /**
   * @example
   * +12025550123
   */
  recipient?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'AgentId',
      content: 'Content',
      extra: 'Extra',
      recipient: 'Recipient',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      content: SendRcsMessageRequestContent,
      extra: 'string',
      recipient: 'string',
    };
  }

  validate() {
    if(this.content && typeof (this.content as any).validate === 'function') {
      (this.content as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

