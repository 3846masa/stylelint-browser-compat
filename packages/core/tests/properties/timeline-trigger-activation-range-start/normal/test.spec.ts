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
        features: ['properties.timeline-trigger-activation-range-start'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          timeline-trigger-activation-range-start: normal;
        }
      `,
      line: 2,
      column: 44,
      endLine: 2,
      endColumn: 50,
      message: messages.rejected(
        'properties.timeline-trigger-activation-range-start.normal',
        '"normal" value specified as timeline-trigger-activation-range-start',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/timeline-trigger-activation-range-start',
      ),
    },
  ],
});
