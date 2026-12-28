// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendRcsMessageRequestContentMediaContentInfo extends $dara.Model {
  /**
   * @remarks
   * The public HTTPS URL of the media file. This parameter is required. The URL can contain up to 2,048 characters. Omit the port or use port 443 to ensure that the file can be downloaded without logon. Do not include user credentials, control characters, or URL fragments.
   * 
   * @example
   * https://example.com/media/appointment.jpg
   */
  fileUrl?: string;
  /**
   * @remarks
   * The public HTTPS URL of the thumbnail. The URL can contain up to 2,048 characters. Omit the port or use port 443 to ensure that the file can be downloaded without logon. Do not include user credentials, control characters, or URL fragments.
   * 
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
  /**
   * @remarks
   * The media file information. Provide the URL of the original file. You can also provide the URL of the thumbnail.
   */
  contentInfo?: SendRcsMessageRequestContentMediaContentInfo;
  /**
   * @remarks
   * The media height applies only to media in cards. Omit this field when you send a standalone media message. Do not pass the card height example to this field.
   * 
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
   * @remarks
   * The public HTTPS URL of the media file. This parameter is required. The URL can contain up to 2,048 characters. Omit the port or use port 443 to ensure that the file can be downloaded without logon. Do not include user credentials, control characters, or URL fragments.
   * 
   * @example
   * https://example.com/media/appointment.jpg
   */
  fileUrl?: string;
  /**
   * @remarks
   * The public HTTPS URL of the thumbnail. The URL can contain up to 2,048 characters. Omit the port or use port 443 to ensure that the file can be downloaded without logon. Do not include user credentials, control characters, or URL fragments.
   * 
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
  /**
   * @remarks
   * The media file information. Provide the URL of the original file. You can also provide the URL of the thumbnail.
   */
  contentInfo?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsMediaContentInfo;
  /**
   * @remarks
   * The height of the media in the card. This parameter is required when media is used. Valid values: SHORT, MEDIUM, and TALL. If CardWidth is set to SMALL, only SHORT and MEDIUM are supported.
   * 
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
   * @remarks
   * The supplementary description of the calendar event, such as notes for visiting the store. The description can contain up to 500 characters.
   * 
   * @example
   * Please arrive at the store 10 minutes in advance
   */
  description?: string;
  /**
   * @remarks
   * The end time of the event. Specify the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970. The end time must be later than the start time.
   * 
   * @example
   * 1796094000000
   */
  endTime?: number;
  /**
   * @remarks
   * The start time of the event. Specify the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970. Convert the time to a timestamp based on the time zone of the appointment location.
   * 
   * @example
   * 1796090400000
   */
  startTime?: number;
  /**
   * @remarks
   * The title of the calendar event, such as store appointment. This parameter is required when you create a calendar event. The title can contain up to 100 characters.
   * 
   * @example
   * Store appointment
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
   * @remarks
   * The phone number used by the dial button. The number can contain only digits, plus signs (+), asterisks (*), and number signs (#). You can specify a short code supported by the service.
   * 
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
   * @remarks
   * The method used to open the link. BROWSER indicates that a browser is used. WEBVIEW indicates that an in-app web page is used. If you select WEBVIEW, you must also specify WebviewViewMode.
   * 
   * @example
   * WEBVIEW
   */
  application?: string;
  /**
   * @remarks
   * The description of the in-app web page. You can specify this parameter only when Application is set to WEBVIEW. The description can contain up to 2,048 characters.
   * 
   * @example
   * Appointment details
   */
  description?: string;
  /**
   * @remarks
   * The HTTP or HTTPS URL that is opened after the user clicks the button. The URL can contain up to 2,048 characters. Do not include user credentials or control characters.
   * 
   * @example
   * https://example.com/appointments/APPT-001
   */
  url?: string;
  /**
   * @remarks
   * The display mode of the in-app web page. This parameter is required when Application is set to WEBVIEW. Valid values: FULL (full screen), HALF (half screen), and TALL (tall screen). Omit this parameter if a browser is used.
   * 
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
   * @remarks
   * The latitude of the destination, in degrees. Valid values: -90 to 90. A positive value indicates north latitude, and a negative value indicates south latitude.
   * 
   * @example
   * 1.2868
   */
  latitude?: number;
  /**
   * @remarks
   * The longitude of the destination, in degrees. Valid values: -180 to 180. A positive value indicates east longitude, and a negative value indicates west longitude.
   * 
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
   * @remarks
   * The name of the place displayed on the map marker, such as the store name. The label can contain up to 2,048 characters.
   * 
   * @example
   * Sample store
   */
  label?: string;
  /**
   * @remarks
   * The latitude and longitude of the destination. Specify both Latitude and Longitude. If you use coordinates, omit the Query parameter.
   */
  latLong?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionViewLocationActionLatLong;
  /**
   * @remarks
   * The map search keyword, such as a place name or a detailed address. The keyword can contain up to 2,048 characters. This parameter and the LatLong parameter are mutually exclusive.
   * 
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
  /**
   * @remarks
   * Invites the user to create a calendar event. Specify the event title, start time, and end time. You can also add a description.
   */
  createCalendarEventAction?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionCreateCalendarEventAction;
  /**
   * @remarks
   * Opens the dialer interface. If you select this action, specify the target number in the PhoneNumber parameter.
   */
  dialAction?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionDialAction;
  /**
   * @remarks
   * The fallback HTTPS URL that is opened when the terminal cannot perform the specified action. The URL can contain up to 2,048 characters. Do not include user credentials or control characters.
   * 
   * @example
   * https://example.com/appointments/APPT-001
   */
  fallbackUrl?: string;
  /**
   * @remarks
   * Opens the specified web page. Specify the Url parameter. You can use the Application parameter to specify how the URL is opened.
   */
  openUrlAction?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsActionOpenUrlAction;
  /**
   * @remarks
   * The business data returned when the user clicks the action button. Encode 1 to 1,536 bytes of data into a standard Base64 string. Retain the required equal signs at the end. The encoded string can contain up to 2,048 characters.
   * 
   * @example
   * dmlldw==
   */
  postbackData?: string;
  /**
   * @remarks
   * Invites the user to share the current location. If you select this action, pass an empty object {}. The user decides whether to share the location.
   * 
   * @example
   * {}
   */
  shareLocationAction?: { [key: string]: any };
  /**
   * @remarks
   * The text displayed on the action button, such as view appointment. This parameter is required when you set an action. The text can contain up to 25 characters.
   * 
   * @example
   * View appointment
   */
  text?: string;
  /**
   * @remarks
   * Opens a map to view the specified location. Specify the latitude and longitude by using LatLong, or search for a place by using Query. You can specify only one of them.
   */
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
   * @remarks
   * The business data returned when the user selects the suggested reply. Encode 1 to 1,536 bytes of data into a standard Base64 string. Retain the required equal signs at the end. The encoded string can contain up to 2,048 characters.
   * 
   * @example
   * Y29uZmlybQ==
   */
  postbackData?: string;
  /**
   * @remarks
   * The display text of the suggested reply, such as confirm store visit. This parameter is required when you set a suggested reply. The text can contain up to 25 characters.
   * 
   * @example
   * Confirm store visit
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
  /**
   * @remarks
   * The action button. This parameter and the Reply parameter are mutually exclusive. Specify the Text and PostbackData parameters, and then select an action from opening a URL, dialing a number, viewing a location, sharing a location, or creating a calendar event.
   */
  action?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsAction;
  /**
   * @remarks
   * The suggested reply. This parameter and the Action parameter are mutually exclusive. Specify the Text parameter for the reply text that the user can select, and the PostbackData parameter used to identify the option.
   */
  reply?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestionsReply;
  /**
   * @remarks
   * Persistent display applies only to message-level suggestions for text messages. For in-card suggestions, omit this field and do not pass PERSISTENT.
   * 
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
   * @remarks
   * The descriptive text of the card, such as appointment notes. Maximum of 2,000 characters.
   * 
   * @example
   * Please arrive at the store 10 minutes in advance
   */
  description?: string;
  /**
   * @remarks
   * The image or video displayed in the card. When using media, specify both ContentInfo and Height.
   */
  media?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsMedia;
  /**
   * @remarks
   * The list of suggestions for the current card. Each card supports up to 4 suggestions, which are counted separately from message-level suggestions. For each item, select a suggested reply or an action button.
   */
  suggestions?: SendRcsMessageRequestContentRichCardCarouselCardCardContentsSuggestions[];
  /**
   * @remarks
   * The title of the card. Maximum of 200 characters. You must specify at least the title or media.
   * 
   * @example
   * Appointment reminder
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
  /**
   * @remarks
   * The list of cards arranged in display order, containing 2 to 10 cards. Each card must include at least a title or media.
   */
  cardContents?: SendRcsMessageRequestContentRichCardCarouselCardCardContents[];
  /**
   * @remarks
   * The width of all cards in the carousel. A value of SMALL indicates narrow cards, and MEDIUM indicates medium-width cards. For narrow cards, the media height cannot be set to TALL.
   * 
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
   * @remarks
   * The public HTTPS URL of the media file. This parameter is required. The URL can contain up to 2,048 characters. Omit the port or use port 443 to ensure that the file can be downloaded without logon. Do not include user credentials, control characters, or URL fragments.
   * 
   * @example
   * https://example.com/media/appointment.jpg
   */
  fileUrl?: string;
  /**
   * @remarks
   * The public HTTPS URL of the thumbnail. The URL can contain up to 2,048 characters. Omit the port or use port 443 to ensure that the file can be downloaded without logon. Do not include user credentials, control characters, or URL fragments.
   * 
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
  /**
   * @remarks
   * The media file information. Provide the URL of the original file. You can also provide the URL of the thumbnail.
   */
  contentInfo?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentMediaContentInfo;
  /**
   * @remarks
   * The height of the media in the card. This parameter is required when media is used. Valid values: SHORT (short), MEDIUM (medium), and TALL (tall).
   * 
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
   * @remarks
   * The supplementary description of the calendar event, such as notes for visiting the store. The description can contain up to 500 characters.
   * 
   * @example
   * Please arrive at the store 10 minutes in advance
   */
  description?: string;
  /**
   * @remarks
   * The end time of the event. Specify the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970. The end time must be later than the start time.
   * 
   * @example
   * 1796094000000
   */
  endTime?: number;
  /**
   * @remarks
   * The start time of the event. Specify the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970. Convert the time to a timestamp based on the time zone of the appointment location.
   * 
   * @example
   * 1796090400000
   */
  startTime?: number;
  /**
   * @remarks
   * The title of the calendar event, such as store appointment. This parameter is required when you create a calendar event. The title can contain up to 100 characters.
   * 
   * @example
   * Store appointment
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
   * @remarks
   * The phone number used by the dial button. The number can contain only digits, plus signs (+), asterisks (*), and number signs (#). You can specify a short code supported by the service.
   * 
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
   * @remarks
   * The method used to open the link. BROWSER indicates that a browser is used. WEBVIEW indicates that an in-app web page is used. If you select WEBVIEW, you must also specify WebviewViewMode.
   * 
   * @example
   * WEBVIEW
   */
  application?: string;
  /**
   * @remarks
   * The description of the in-app web page. You can specify this parameter only when Application is set to WEBVIEW. The description can contain up to 2,048 characters.
   * 
   * @example
   * Appointment details
   */
  description?: string;
  /**
   * @remarks
   * The HTTP or HTTPS URL that is opened after the user clicks the button. The URL can contain up to 2,048 characters. Do not include user credentials or control characters.
   * 
   * @example
   * https://example.com/appointments/APPT-001
   */
  url?: string;
  /**
   * @remarks
   * The display mode of the in-app web page. This parameter is required when Application is set to WEBVIEW. Valid values: FULL (full screen), HALF (half screen), and TALL (tall screen). Omit this parameter if a browser is used.
   * 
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
   * @remarks
   * The latitude of the destination, in degrees. Valid values: -90 to 90. A positive value indicates north latitude, and a negative value indicates south latitude.
   * 
   * @example
   * 1.2868
   */
  latitude?: number;
  /**
   * @remarks
   * The longitude of the destination, in degrees. Valid values: -180 to 180. A positive value indicates east longitude, and a negative value indicates west longitude.
   * 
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
   * @remarks
   * The name of the place displayed on the map marker, such as the store name. The label can contain up to 2,048 characters.
   * 
   * @example
   * Sample store
   */
  label?: string;
  /**
   * @remarks
   * The latitude and longitude of the destination. Specify both Latitude and Longitude. If you use coordinates, omit the Query parameter.
   */
  latLong?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionViewLocationActionLatLong;
  /**
   * @remarks
   * The map search keyword, such as a place name or a detailed address. The keyword can contain up to 2,048 characters. This parameter and the LatLong parameter are mutually exclusive.
   * 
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
  /**
   * @remarks
   * Invites the user to create a calendar event. Specify the event title, start time, and end time. You can also add a description.
   */
  createCalendarEventAction?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionCreateCalendarEventAction;
  /**
   * @remarks
   * Opens the dialer interface. If you select this action, specify the target number in the PhoneNumber parameter.
   */
  dialAction?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionDialAction;
  /**
   * @remarks
   * The fallback HTTPS URL that is opened when the terminal cannot perform the specified action. The URL can contain up to 2,048 characters. Do not include user credentials or control characters.
   * 
   * @example
   * https://example.com/appointments/APPT-001
   */
  fallbackUrl?: string;
  /**
   * @remarks
   * Opens the specified web page. Specify the Url parameter. You can use the Application parameter to specify how the URL is opened.
   */
  openUrlAction?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsActionOpenUrlAction;
  /**
   * @remarks
   * The business data returned when the user clicks the action button. Encode 1 to 1,536 bytes of data into a standard Base64 string. Retain the required equal signs at the end. The encoded string can contain up to 2,048 characters.
   * 
   * @example
   * dmlldw==
   */
  postbackData?: string;
  /**
   * @remarks
   * Invites the user to share the current location. If you select this action, pass an empty object {}. The user decides whether to share the location.
   * 
   * @example
   * {}
   */
  shareLocationAction?: { [key: string]: any };
  /**
   * @remarks
   * The text displayed on the action button, such as view appointment. This parameter is required when you set an action. The text can contain up to 25 characters.
   * 
   * @example
   * View appointment
   */
  text?: string;
  /**
   * @remarks
   * Opens a map to view the specified location. Specify the latitude and longitude by using LatLong, or search for a place by using Query. You can specify only one of them.
   */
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
   * @remarks
   * The business data returned when the user selects the suggested reply. Encode 1 to 1,536 bytes of data into a standard Base64 string. Retain the required equal signs at the end. The encoded string can contain up to 2,048 characters.
   * 
   * @example
   * Y29uZmlybQ==
   */
  postbackData?: string;
  /**
   * @remarks
   * The display text of the suggested reply, such as confirm store visit. This parameter is required when you set a suggested reply. The text can contain up to 25 characters.
   * 
   * @example
   * Confirm store visit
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
  /**
   * @remarks
   * The action button. This parameter and the Reply parameter are mutually exclusive. Specify the Text and PostbackData parameters, and then select an action from opening a URL, dialing a number, viewing a location, sharing a location, or creating a calendar event.
   */
  action?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsAction;
  /**
   * @remarks
   * The suggested reply. This parameter and the Action parameter are mutually exclusive. Specify the Text parameter for the reply text that the user can select, and the PostbackData parameter used to identify the option.
   */
  reply?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestionsReply;
  /**
   * @remarks
   * Persistent display applies only to message-level suggestions for text messages. For in-card suggestions, omit this field and do not pass PERSISTENT.
   * 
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
   * @remarks
   * The descriptive text of the card, such as appointment notes. Maximum of 2,000 characters.
   * 
   * @example
   * Please arrive at the store 10 minutes in advance
   */
  description?: string;
  /**
   * @remarks
   * The image or video displayed in the card. When using media, specify both ContentInfo and Height.
   */
  media?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentMedia;
  /**
   * @remarks
   * The list of suggestions for the current card. Each card supports up to 4 suggestions, which are counted separately from message-level suggestions. For each item, select a suggested reply or an action button.
   */
  suggestions?: SendRcsMessageRequestContentRichCardStandaloneCardCardContentSuggestions[];
  /**
   * @remarks
   * The title of the card. Maximum of 200 characters. You must specify at least the title or media.
   * 
   * @example
   * Appointment reminder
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
  /**
   * @remarks
   * The content of the standalone card. You must provide at least a title or media. You can also add a description and in-card suggestions.
   */
  cardContent?: SendRcsMessageRequestContentRichCardStandaloneCardCardContent;
  /**
   * @remarks
   * The layout of the standalone card. HORIZONTAL indicates a horizontal layout. You must specify ThumbnailImageAlignment, and the card cannot contain only media. VERTICAL indicates a vertical layout. Omit ThumbnailImageAlignment.
   * 
   * @example
   * HORIZONTAL
   */
  cardOrientation?: string;
  /**
   * @remarks
   * The thumbnail alignment for horizontal cards. LEFT indicates left-aligned, and RIGHT indicates right-aligned. This parameter is required only when CardOrientation is set to HORIZONTAL. Omit this parameter for vertical layouts.
   * 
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
  /**
   * @remarks
   * The carousel card. When sending a carousel message, specify the card width in CardWidth and the list of cards in CardContents.
   */
  carouselCard?: SendRcsMessageRequestContentRichCardCarouselCard;
  /**
   * @remarks
   * The standalone card. When sending a standalone card, specify the card orientation in CardOrientation and the card content in CardContent.
   */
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
   * @remarks
   * The supplementary description of the calendar event, such as notes for visiting the store. The description can contain up to 500 characters.
   * 
   * @example
   * Please arrive at the store 10 minutes in advance
   */
  description?: string;
  /**
   * @remarks
   * The end time of the event. Specify the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970. The end time must be later than the start time.
   * 
   * @example
   * 1796094000000
   */
  endTime?: number;
  /**
   * @remarks
   * The start time of the event. Specify the number of milliseconds that have elapsed since 00:00:00 UTC on January 1, 1970. Convert the time to a timestamp based on the time zone of the appointment location.
   * 
   * @example
   * 1796090400000
   */
  startTime?: number;
  /**
   * @remarks
   * The title of the calendar event, such as store appointment. This parameter is required when you create a calendar event. The title can contain up to 100 characters.
   * 
   * @example
   * Store appointment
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
   * @remarks
   * The phone number used by the dial button. The number can contain only digits, plus signs (+), asterisks (*), and number signs (#). You can specify a short code supported by the service.
   * 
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
   * @remarks
   * The method used to open the link. BROWSER indicates that a browser is used. WEBVIEW indicates that an in-app web page is used. If you select WEBVIEW, you must also specify WebviewViewMode.
   * 
   * @example
   * WEBVIEW
   */
  application?: string;
  /**
   * @remarks
   * The description of the in-app web page. You can specify this parameter only when Application is set to WEBVIEW. The description can contain up to 2,048 characters.
   * 
   * @example
   * Appointment details
   */
  description?: string;
  /**
   * @remarks
   * The HTTP or HTTPS URL that is opened after the user clicks the button. The URL can contain up to 2,048 characters. Do not include user credentials or control characters.
   * 
   * @example
   * https://example.com/appointments/APPT-001
   */
  url?: string;
  /**
   * @remarks
   * The display mode of the in-app web page. This parameter is required when Application is set to WEBVIEW. Valid values: FULL (full screen), HALF (half screen), and TALL (tall screen). Omit this parameter if a browser is used.
   * 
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
   * @remarks
   * The latitude of the destination, in degrees. Valid values: -90 to 90. A positive value indicates north latitude, and a negative value indicates south latitude.
   * 
   * @example
   * 1.2868
   */
  latitude?: number;
  /**
   * @remarks
   * The longitude of the destination, in degrees. Valid values: -180 to 180. A positive value indicates east longitude, and a negative value indicates west longitude.
   * 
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
   * @remarks
   * The name of the place displayed on the map marker, such as the store name. The label can contain up to 2,048 characters.
   * 
   * @example
   * Sample store
   */
  label?: string;
  /**
   * @remarks
   * The latitude and longitude of the destination. Specify both Latitude and Longitude. If you use coordinates, omit the Query parameter.
   */
  latLong?: SendRcsMessageRequestContentSuggestionsActionViewLocationActionLatLong;
  /**
   * @remarks
   * The map search keyword, such as a place name or a detailed address. The keyword can contain up to 2,048 characters. This parameter and the LatLong parameter are mutually exclusive.
   * 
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
  /**
   * @remarks
   * Invites the user to create a calendar event. Specify the event title, start time, and end time. You can also add a description.
   */
  createCalendarEventAction?: SendRcsMessageRequestContentSuggestionsActionCreateCalendarEventAction;
  /**
   * @remarks
   * Opens the dialer interface. If you select this action, specify the target number in the PhoneNumber parameter.
   */
  dialAction?: SendRcsMessageRequestContentSuggestionsActionDialAction;
  /**
   * @remarks
   * The fallback HTTPS URL that is opened when the terminal cannot perform the specified action. The URL can contain up to 2,048 characters. Do not include user credentials or control characters.
   * 
   * @example
   * https://example.com/appointments/APPT-001
   */
  fallbackUrl?: string;
  /**
   * @remarks
   * Opens the specified web page. Specify the Url parameter. You can use the Application parameter to specify how the URL is opened.
   */
  openUrlAction?: SendRcsMessageRequestContentSuggestionsActionOpenUrlAction;
  /**
   * @remarks
   * The business data returned when the user clicks the action button. Encode 1 to 1,536 bytes of data into a standard Base64 string. Retain the required equal signs at the end. The encoded string can contain up to 2,048 characters.
   * 
   * @example
   * dmlldw==
   */
  postbackData?: string;
  /**
   * @remarks
   * Invites the user to share the current location. If you select this action, pass an empty object {}. The user decides whether to share the location.
   * 
   * @example
   * {}
   */
  shareLocationAction?: { [key: string]: any };
  /**
   * @remarks
   * The text displayed on the action button, such as view appointment. This parameter is required when you set an action. The text can contain up to 25 characters.
   * 
   * @example
   * View appointment
   */
  text?: string;
  /**
   * @remarks
   * Opens a map to view the specified location. Specify the latitude and longitude by using LatLong, or search for a place by using Query. You can specify only one of them.
   */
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
   * @remarks
   * The business data returned when the user selects the suggested reply. Encode 1 to 1,536 bytes of data into a standard Base64 string. Retain the required equal signs at the end. The encoded string can contain up to 2,048 characters.
   * 
   * @example
   * Y29uZmlybQ==
   */
  postbackData?: string;
  /**
   * @remarks
   * The display text of the suggested reply, such as confirm store visit. This parameter is required when you set a suggested reply. The text can contain up to 25 characters.
   * 
   * @example
   * Confirm store visit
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
  /**
   * @remarks
   * The action button. This parameter and the Reply parameter are mutually exclusive. Specify the Text and PostbackData parameters, and then select an action from opening a URL, dialing a number, viewing a location, sharing a location, or creating a calendar event.
   */
  action?: SendRcsMessageRequestContentSuggestionsAction;
  /**
   * @remarks
   * The suggested reply. This parameter and the Action parameter are mutually exclusive. Specify the Text parameter for the reply text that the user can select, and the PostbackData parameter used to identify the option.
   */
  reply?: SendRcsMessageRequestContentSuggestionsReply;
  /**
   * @remarks
   * The display mode of the suggestion. You can set this parameter to PERSISTENT only for message-level suggestions of TEXT messages, which indicates that the suggestions are persistently displayed. A maximum of four persistent suggestions can be set. Omit this parameter in other cases.
   * 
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
  /**
   * @remarks
   * The image or video of the standalone media message. This parameter is required when Type is set to MEDIA. Specify the ContentInfo parameter and omit the Height parameter.
   */
  media?: SendRcsMessageRequestContentMedia;
  /**
   * @remarks
   * The rich media card. If Type is CARD, specify only StandaloneCard. If Type is CAROUSEL, specify only CarouselCard.
   */
  richCard?: SendRcsMessageRequestContentRichCard;
  /**
   * @remarks
   * The list of message-level suggestions. A maximum of 11 suggestions are supported and displayed in the array order. For each item, select either a suggested reply or an action button.
   */
  suggestions?: SendRcsMessageRequestContentSuggestions[];
  /**
   * @remarks
   * The body of the text message. This parameter is required when Type is set to TEXT. The body can contain up to 3,072 characters and cannot consist entirely of whitespace characters.
   * 
   * @example
   * Your appointment is scheduled for 10:00 AM tomorrow. Please confirm whether you will visit the store
   */
  text?: string;
  /**
   * @remarks
   * The message type. This parameter is required and case-sensitive. TEXT indicates a text message. Specify the Text parameter. MEDIA indicates a standalone media message. Specify the Media parameter. CARD indicates a standalone card. Specify the RichCard.StandaloneCard parameter. CAROUSEL indicates a carousel card. Specify the RichCard.CarouselCard parameter. Specify only the content that corresponds to the message type.
   * 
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
   * @remarks
   * The RCS agent ID used to send the message. Specify the platform agent ID under the current account. The ID must be exactly 20 Unicode code points in length and cannot consist entirely of whitespace characters. Do not specify the ID assigned by the supplier.
   * 
   * @example
   * RCSAGENT000000000001
   */
  agentId?: string;
  /**
   * @remarks
   * The message content. You must specify the Type parameter and the corresponding content. If you use an SDK, pass the content object. If you construct an RPC request, serialize the content into a UTF-8 JSON string and encode it once according to the signature rules. The maximum size of the content after platform conversion is 250,000 bytes, which includes buttons, links, and escape characters, but excludes the media files themselves and the Extra parameter.
   */
  content?: SendRcsMessageRequestContent;
  /**
   * @remarks
   * The custom business string, such as an order ID or transaction ID, up to 256 Unicode code points. The downstream status receipt returns this value as-is in the root-level extra field. Do not use it to deduplicate send requests.
   * 
   * @example
   * APPT-001
   */
  extra?: string;
  /**
   * @remarks
   * The international mobile phone number of the recipient. Specify the country or region code and the mobile phone number. The number must contain 2 to 15 digits, cannot start with 0, and can be prefixed with a plus sign (+). Do not include spaces, hyphens, parentheses, or the 00 prefix. Mobile phone numbers in the Chinese mainland (+86) are not supported.
   * 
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

