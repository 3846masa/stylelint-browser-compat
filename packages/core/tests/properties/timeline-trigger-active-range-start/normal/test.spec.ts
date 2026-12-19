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
        features: ['properties.timeline-trigger-active-range-start'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          timeline-trigger-active-range-start: normal;
        }
      `,
      line: 2,
      column: 40,
      endLine: 2,
      endColumn: 46,
      message: messages.rejected(
        'properties.timeline-trigger-active-range-start.normal',
        '"normal" value specified as timeline-trigger-active-range-start',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/timeline-trigger-active-range-start',
      ),
    },
  ],
});
