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
        features: ['properties.scroll-marker-group'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          scroll-marker-group: after;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.scroll-marker-group.after',
        '"after" value specified as scroll-marker-group',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-marker-group',
      ),
    },
  ],
});
