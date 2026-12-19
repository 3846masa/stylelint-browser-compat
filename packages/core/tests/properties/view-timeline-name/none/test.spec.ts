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
        features: ['properties.view-timeline-name'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          view-timeline-name: none;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.view-timeline-name.none',
        '"none" value specified as view-timeline-name',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-timeline-name',
      ),
    },
  ],
});
