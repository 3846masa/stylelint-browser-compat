/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { timeline-trigger-activation-range-end: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 44,
      message: messages.rejected(
        'properties.timeline-trigger-activation-range-end',
        '"timeline-trigger-activation-range-end" property',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/timeline-trigger-activation-range-end',
      ),
    },
  ],
});
