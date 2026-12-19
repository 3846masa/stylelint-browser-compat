import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 145' }],
  reject: [
    {
      code: stripIndent`
        #id {
          timeline-scope: all;
        }
      `,
      column: 19,
      endColumn: 22,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.timeline-scope.all',
        '"all" value specified as timeline-scope',
        'Chrome 145',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/timeline-scope',
      ),
    },
  ],
});
