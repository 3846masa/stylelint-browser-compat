/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { scroll-timeline-axis: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 27,
      message: messages.rejected(
        'properties.scroll-timeline-axis',
        '"scroll-timeline-axis" property',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-timeline-axis',
        '',
      ),
    },
  ],
});
